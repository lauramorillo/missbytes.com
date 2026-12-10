---
title: "Enseñando DevSecOps a mi asistente de código con IA: del «Vibe Coding» a un arnés SDLC real"
description: "Cómo construí un hook local de ciclo de vida que intercepta las escrituras de archivos de agentes de IA, analiza Terraform HCL2 en un AST frente a políticas declarativas en YAML y fuerza la autocorrección en tiempo real."
urlSlug: "ensenando-devsecops-asistente-ia"
pubDate: 2026-07-06
lang: "es"
translationKey: "devsecops-sdlc-harness"
originalLang: "en"
isTranslated: true
source: "medium"
originalUrl: "https://medium.com/@laura.morillovelarde/teaching-my-ai-coding-assistant-devsecops-from-vibe-coding-to-a-real-sdlc-harness-%EF%B8%8F-d77ec7cdad97"
heroImage: "/images/blog/devsecops-sdlc-harness/hook-architecture.png"
tags: ["devsecops", "terraform", "hooks", "google-antigravity", "google-cloud"]
---

![Diagrama de arquitectura «DevSecOps AI Agent Security Hook Architecture»: muestra el flujo donde un agente de IA intenta escribir un archivo, es interceptado por Sentinel Hook (parser AST de HCL2 + motor de políticas) y deriva en permitir o denegar con instrucciones de remediación.](/images/blog/devsecops-sdlc-harness/hook-architecture.png)
*Flujo del hook*

Me encantan los asistentes de código con IA. De verdad. Ahorran tiempo, ayudan con el código repetitivo y, seamos sinceras, hacen que programar o montar infraestructura en la nube sea mucho más divertido. Pero hace poco, trabajando en un proyecto de Google Cloud, casi me da un microinfarto.

Le pedí a mi agente de IA que *«añadiera una regla rápida de firewall para SSH y así poder probar la conexión»*.

¿Y qué escribió?

```hcl
resource "google_compute_firewall" "allow_ssh" {
  name    = "allow-ssh-for-testing"
  network = "default"
  allow {
    protocol = "tcp"
    ports    = ["22"]
  }
  source_ranges = ["0.0.0.0/0"]
}
```

Exacto. Acceso SSH público abierto a todo Internet. *«Solo para pruebas»*, me aseguró el agente. Claro. Porque todas sabemos que los recursos «temporales para pruebas» en infraestructura cloud tienen la curiosa costumbre de quedarse para siempre en producción.

Saltaron todas mis alarmas de seguridad.

Para quienes trabajamos con infraestructura en la nube (¡lo mío es el cloud, al fin y al cabo! 😜), esta es una pesadilla clásica. Pero ¿cómo lo resolvemos?

Podríamos revisar a mano cada línea que escribe el agente, pero eso anula gran parte de la ventaja de la asistencia autónoma. También podríamos levantar un segundo LLM para auditar el código, pero eso añade latencia, complica el entorno y sigue sin ofrecer garantías deterministas de cumplimiento.

## Más allá del «Vibe Coding»: hacia un arnés SDLC real

Esto me hizo reflexionar. Estamos viviendo el auge de los agentes de IA, pero hay un abismo entre el **«vibe coding»** —donde escribimos prompts, cruzamos los dedos y esperamos que el agente no despliegue nada inseguro— y construir un verdadero **arnés de ciclo de vida de desarrollo de software (SDLC)** para agentes.

Por suerte, empiezan a consolidarse herramientas que nos permiten incrustar nuestras propias directrices, políticas de cumplimiento y restricciones directamente dentro del flujo de trabajo del agente. En vez de confiar en que el modelo acierte siempre, podemos levantar límites automatizados imposibles de esquivar.

Así que decidí construir una prueba de concepto: **Sentinel DevSecOps Hook**. Un hook local de ciclo de vida que intercepta las escrituras de archivos del agente, evalúa el código Terraform frente a políticas de seguridad declarativas y obliga al agente a autocorregirse en tiempo real.

Así es como lo construí y por qué funciona.

## 🛠️ La arquitectura: interceptando al agente

El ingrediente secreto son los *lifecycle hooks*. Plataformas modernas de agentes de IA como [Antigravity](https://antigravity.google/docs/hooks) permiten registrar hooks que se ejecutan justo antes o después de invocar una herramienta. En nuestro caso, queremos disparar un hook inmediatamente antes de que el agente utilice cualquier herramienta de escritura de archivos (como `write_to_file` o `replace_file_content`).

Siguiendo el diagrama del inicio del artículo, así coordina el arnés cada paso cuando el agente intenta escribir un archivo `.tf`:

1. El entorno de Antigravity pausa la ejecución y envía el contenido propuesto a nuestro script local ([`run_sentinel.sh`](https://github.com/lauramorillo/sentinel-devsecops/blob/main/run_sentinel.sh)).
2. El script invoca nuestro wrapper en Python ([`sentinel_cli_hook.py`](https://github.com/lauramorillo/sentinel-devsecops/blob/main/sentinel_cli_hook.py)).
3. El motor analiza el código HCL y lo evalúa frente a nuestras políticas definidas en [`safety_policy.yaml`](https://github.com/lauramorillo/sentinel-devsecops/blob/main/safety_policy.yaml) (puedes consultar detalles sobre reglas seguras en la [documentación oficial de Firewall de Google Cloud](https://cloud.google.com/firewall/docs/firewalls)).
4. Si todo cumple las reglas, el hook devuelve `allow` y el archivo se guarda.
5. Si detecta una violación de política, el hook devuelve `deny` acompañado de **instrucciones concretas de remediación**.
6. El agente recibe el rechazo, actualiza su contexto, corrige su propio código y reintenta la escritura.

¿Lo mejor? **Cero llamadas extra a APIs de IA.** La autocorrección ocurre de forma natural dentro de la propia sesión activa del agente gracias al mensaje de remediación que le devolvemos.

## 🔍 Analizando HCL2 de verdad (nada de expresiones regulares frágiles)

Al crear herramientas de seguridad resulta tentador tirar de expresiones regulares para buscar patrones peligrosos como `0.0.0.0/0`. Pero las regex fallan en cuanto aparecen casos borde: ¿qué pasa si el agente cambia espacios, formatea los bloques de otra manera o deja una línea comentada?

Para hacerlo sólido utilicé `python-hcl2` y convertí el código Terraform propuesto en un árbol de sintaxis abstracta (AST).

> 📎 **Sobre el código:** El núcleo de la evaluación vive en [`security_agents.py`](https://github.com/lauramorillo/sentinel-devsecops/blob/main/security_agents.py). La librería transforma archivos HCL en diccionarios anidados de Python:

```python
import hcl2

def _parse_hcl(hcl_code: str) -> dict:
    try:
        return hcl2.load(io.StringIO(hcl_code))
    except Exception as e:
        print(f"[Sentinel] HCL parse error: {e}", file=sys.stderr)
        return {}
```

Una vez parseado, podemos inspeccionar bloques de recursos concretos (como `google_compute_firewall`) y recorrer sus atributos anidados de forma recursiva, sin importar cómo estén indentados o formateados.

## 🛡️ Políticas de seguridad declarativas

Quería que las políticas de seguridad estuvieran completamente desacopladas de la lógica en Python. De este modo, si quieres incorporar el plugin en tu propio flujo de trabajo, no necesitas tocar ni una línea de código: basta con abrir [`safety_policy.yaml`](https://github.com/lauramorillo/sentinel-devsecops/blob/main/safety_policy.yaml) y personalizar, añadir o quitar reglas según los requisitos de tus entornos.

Para ello diseñé una estructura YAML declarativa en [`safety_policy.yaml`](https://github.com/lauramorillo/sentinel-devsecops/blob/main/safety_policy.yaml):

```yaml
- name: "BlockAdminPortsFromPublicInternet"
  severity: "CRITICAL"
  rule: >
    Deny google_compute_firewall or google_compute_firewall_policy_rule allowing
    ingress to ports 22 (SSH), 3389 (RDP), or 5432 (PostgreSQL) from
    source_ranges containing '0.0.0.0/0'.
  detect:
    resource_types:
      - google_compute_firewall
      - google_compute_firewall_policy_rule
    conditions:
      - attribute: source_ranges
        contains: "0.0.0.0/0"
      - attribute: ports
        contains_any: ["22", "3389", "5432"]
  remediation: >
    Replace source_ranges = ["0.0.0.0/0"] with source_ranges = ["35.235.240.0/20"]
    (GCP Identity-Aware Proxy CIDR range) to restrict SSH/RDP/PostgreSQL access
    to IAP only instead of the public internet.
```

Nuestro motor en Python lee este YAML, proyecta las condiciones del bloque `detect` (`contains`, `missing`, `missing_or_not`, `contains_any`) sobre el AST de HCL2 y dispara una violación si se cumplen todas las condiciones.

## 🔄 El bucle de autocorrección en acción

Veamos qué ocurre cuando el agente intenta escribir aquella regla insegura de firewall.

El hook intercepta `write_to_file`, construye el AST y comprueba que `source_ranges` contiene `0.0.0.0/0` y `ports` incluye `22`. Bloquea la escritura y devuelve este JSON al entorno del agente:

```json
{
  "decision": "deny",
  "reason": "[Sentinel] Security policy violations detected in main.tf.\n\n• BlockAdminPortsFromPublicInternet [CRITICAL]: Deny google_compute_firewall allowing ingress to port 22 from 0.0.0.0/0.\n  ➜ Replace source_ranges = [\"0.0.0.0/0\"] with source_ranges = [\"35.235.240.0/20\"] (GCP Identity-Aware Proxy CIDR range) to restrict SSH access to IAP only.\n\nPlease fix the violations listed above and retry writing the file."
}
```

El agente lee la explicación y, al ser un LLM, entiende las instrucciones al vuelo. No falla ni se detiene: modifica inmediatamente su propuesta y escribe:

```hcl
resource "google_compute_firewall" "allow_ssh" {
  name    = "allow-ssh-via-iap"
  network = "default"
  allow {
    protocol = "tcp"
    ports    = ["22"]
  }
  source_ranges = ["35.235.240.0/20"] # Restrict to GCP Identity-Aware Proxy
}
```

Este segundo intento supera el hook sin problemas y se guarda en disco. Cumplimiento garantizado en milisegundos y sin intervención manual.

> 📎 **Un detalle de seguridad importante: diseño *Fail-Closed*** — Si el parser falla (por ejemplo, ante un error de sintaxis en el archivo Terraform propuesto) o falta alguna dependencia, el hook está diseñado en modo *fail-closed*: bloquea la escritura. En seguridad siempre es preferible detener una escritura potencialmente válida antes que dejar pasar accidentalmente una configuración insegura. Puedes leer más sobre reenvío TCP seguro en la [documentación oficial de Identity-Aware Proxy en Google Cloud](https://cloud.google.com/iap/docs/using-tcp-forwarding).

## 📊 Retrospectiva: qué funcionó bien y siguientes pasos

### Qué funcionó bien

- **Un arnés SDLC real:** En vez de hacer *vibe coding*, definimos límites estrictos. Al acoplar las validaciones de cumplimiento directamente a las herramientas de escritura, garantizamos que el repositorio respete la postura de seguridad en todo momento.
- **Rapidísimo:** Evaluar las políticas sobre el AST tarda menos de 15 milisegundos. Todo corre en local sin depender de APIs externas ni de llamadas secundarias a un LLM.
- **Extensiones declarativas:** Añadir nuevas reglas para bases de datos Cloud SQL, clústeres GKE o buckets de Cloud Storage lleva apenas 10 líneas de YAML, sin tocar código.

### Qué mejorar

- **Resolución dinámica de variables:** Ahora mismo el motor evalúa valores literales en los archivos `.tf`. Si el agente referencia una variable (por ejemplo, `source_ranges = var.allowed_ips`), el análisis estático aún no resuelve su valor. El siguiente paso natural es cruzar también `variables.tf` y `terraform.tfvars`.
- **Soporte multiproveedor:** Por ahora las reglas están centradas en Google Cloud; añadir políticas equivalentes para AWS o Azure está en mi lista de pendientes.

## 🚀 Conclusión

Los agentes de IA están transformando cómo escribimos código, pero la seguridad no puede quedarse para el final. Con hooks locales y ligeros en el ciclo de vida podemos dejar atrás el *vibe coding* y construir un arnés robusto que mantenga nuestros entornos cloud seguros sin frenar el desarrollo.

Puedes consultar todo el código y probar el plugin en tu propio espacio de trabajo aquí: [**Repositorio en GitHub (`lauramorillo/sentinel-devsecops`)**](https://github.com/lauramorillo/sentinel-devsecops).
