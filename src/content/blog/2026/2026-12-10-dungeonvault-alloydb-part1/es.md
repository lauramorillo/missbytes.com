---
title: "DungeonVault: Escalando tus partidas de D&D con AlloyDB Express"
description: "Cómo monté una aplicación para partidas de Dragones y Mazmorras y un monitor de telemetría sobre Cloud Run y AlloyDB Express (PostgreSQL 18): Scale-to-Zero real, pruebas de estrés de hasta 5.400 escrituras/s y letra pequeña al migrar a AlloyDB Standard."
urlSlug: "dungeonvault-escalando-partidas-dnd-alloydb-express"
pubDate: 2026-12-10
lang: "es"
translationKey: "dungeonvault-alloydb-part1"
originalLang: "es"
isTranslated: false
source: "missbytes"
heroImage: "/images/blog/dungeonvault-alloydb-part1/01-gemini-monster-portrait.png"
tags: ["alloydb", "postgresql", "google-cloud", "cloud-run", "terraform", "nodejs"]
---

¡Hoy arranco una serie de varios posts en la que vamos a "jugar" a Dragones y Mazmorras!

La mayoría de las cargas de trabajo con tráfico intermitente pasan más del 90% de la semana sin hacer nada. Una herramienta para gestionar campañas de rol que se reúne los sábados por la noche permanece apagada el resto de la semana. Es la misma problemática que podemos encontrar en entornos de staging, que duermen durante el fin de semana o las herramientas SaaS B2B internas se quedan vacías a partir de las seis de la tarde. Además, en el caso de proyectos indie, pueden pasar horas sin un solo registro nuevo.
Elegir base de datos para ese patrón de tráfico obligaba hasta hace poco a tomar una decisión desde el primer día. Podías pagar unos $250+/mes de entrada para mantener encendido 24/7 un clúster PostgreSQL en alta disponibilidad aunque nadie usara tu aplicación, o empezar con una base de datos "de juguete" y jugártela con una migración a contrarreloj en mitad de tu primer pico real de tráfico.

He vibecodeado **DungeonVault**, una aplicación que puede acompañar a jugadores de Dragones y Mazmorras durante su partida de rol. Desarrollada con Cloud Run y Node.js utiliza AlloyDB como base de datos para comprobar cómo se comporta en ambas situaciones, tanto gastando 0 cuando nadie hace uso de ella como escalando para soportar picos de combates simultáneos. He inicializado el sistema usando contenido de **SRD 5.1 de Dungeons & Dragons 5e (`CC-BY-4.0`)**.

Además he desarrollado una aplicación que nos permite visualizar en una consola independiente los tiempos de latencia al despertar, las escrituras por segundo, los percentiles `p50`/`p95`/`p99`, lanzar pruebas de estrés, realizar auditoría de consultas de IA y gestionar y monitorizar la replicación, puntos que pondremos a prueba a lo largo de diferentes artículos.

<img
  src="/images/blog/dungeonvault-alloydb-part1/01-gemini-monster-portrait.png"
  alt="Interfaz de DungeonVault con retrato del dragón generado en vivo con Gemini"
  width="2880"
  height="1920"
  loading="lazy"
  decoding="async"
/>

## Creando AlloyDB Express con `gcloud` y Terraform

En la línea de todo lo que hago quería gestionar todo el entorno con IaC de manera que pudiera tirar y levantar el entorno de manera sencilla las veces que lo necesitara y siempre busco apoyarme en los módulos oficiales de Google (`GoogleCloudPlatform/alloy-db/google`, `cloud-run/google//modules/v2` y `terraform-google-modules/network/google`). Sin embargo aunque la versión `9.0.2` del módulo oficial de AlloyDB ya permite elegir `POSTGRES_18`, ni el módulo ni el proveedor `hashicorp/google-beta` soportan todavía AlloyDB Express mientras está en Preview.

Por suerte con la última versión del SDK de Google Cloud (`gcloud 594+`), podemos crear un clúster de AlloyDB Express desde línea de comandos con solo dos instrucciones y nos permite además gestionar flags de base de datos que necesitaremos para algunas de las funcionalidades que iremos viendo:

```bash
gcloud beta alloydb clusters create dungeonvault-cluster \
  --region=europe-west2 \
  --database-version=POSTGRES_18 \
  --enable-express \
  --enable-private-service-connect \
  --password="$DB_PASSWORD"

gcloud beta alloydb instances create dungeonvault-primary \
  --cluster=dungeonvault-cluster \
  --region=europe-west2 \
  --instance-type=PRIMARY \
  --availability-type=ZONAL \
  --cpu-count=1 \
  --enable-public-dns \
  --allowed-psc-projects="$PROJECT_ID" \
  --database-flags="parameterized_views.enabled=on,alloydb.enable_pglogical=on,alloydb.logical_decoding=on"
```

Como me resisto a tener que crear ni borrar nada a mano haciendo "clickops", integré esos comandos con el módulo oficial `terraform-google-modules/gcloud/google` ([`terraform/alloydb.tf`](https://github.com/lauramorillo/dungeon-vault/blob/main/terraform/alloydb.tf)) y levanté un endpoint interno de **Private Service Connect (PSC)** en la IP privada `10.20.0.2` dentro de `dungeonvault-vpc`. De esta manera tanto el clúster Express como la instancia primaria quedan listas.

La ventaja de Express es que cuando pasan 15 minutos sin recibir llamadas, el cómputo entra en pausa automáticamente para que no pagues nada. Además, durante el primer año se incluyen en el tramo gratuito 50 unidades de computación y 2 gigas de almacenamiento mensualmente. Para que os hagáis una idea si la aplicación se usara únicamente para partidas los fines de semana, bastaría con el tier gratuito con partidas de hasta 11 horas cada fin de semana y con consultas esporádicas podríamos hacer hasta 200 al mes si dejamos que se duerma entre una y otra consulta (lo que serían unas 6 o 7 diarias). Si además necesitamos más almacenamiento el disco puede crecer automáticamente hasta un máximo de 20GB, aunque sí que tendremos que pagar por ese extra de almacenamiento.

## Cuidado con tu configuración de conexión en base de datos

Tras desplegar las dos aplicaciones en **Cloud Run**, detecté varios problemas en el código desplegado que arruinaban por completo la funcionalidad de ahorro de Express. Mientras la aplicación estaba cargada en el navegador, la web consultaba `/api/status` cada 4 segundos y el endpoint de `/health` para monitorizar el estado de la aplicación lanzaba un `SELECT 1` para comprobar la conectividad con la base de datos, obligando a que esta se mantuviera activa aunque ningún usuario estuviera realmente haciendo peticiones.

Para corregirlo, pasé tanto la aplicación de juego como la de monitorización a **Server-Sent Events (SSE)** diseñados para detener por completo cualquier consulta a PostgreSQL en cuanto no hay pestañas conectadas (`sseClients.size === 0`), y fijamos `idleTimeoutMillis: 30_000` en `pg.Pool` ([`shared/src/db.ts`](https://github.com/lauramorillo/dungeon-vault/blob/main/shared/src/db.ts)) para liberar conexiones inactivas a los treinta segundos.

Sin embargo, con esta solución conseguí un ahorro en base de datos pero a costa de un mayor coste en Cloud Run dado que si un usuario deja una pestaña abierta en el navegador, aunque no estuviera interactuando con la aplicación dicha conexión se mantenía abierta en el servidor, no dejando nunca escalar a 0 el contenedor. Para evitar ese coste extra añadí pautas de detección para saber si la pestaña estaba activa o no en el navegador del usuario y un sistema de desconexión por inactividad.

<img
  src="/images/blog/dungeonvault-alloydb-part1/01-sse-idle-pause.png"
  alt="Conexión SSE en reposo automático para permitir Scale-to-Zero tanto en Cloud Run como en AlloyDB Express"
  width="1920"
  height="1080"
  loading="lazy"
  decoding="async"
/>

Otro problema con la configuración por defecto puede venir ligado con el despertar en frío de la base de datos. Cuando Express está dormido y entra el primer usuario la instancia puede tardar 20 segundos (o incluso más si tiene algún mantenimiento pendiente de aplicar). Como los _timeouts_ de conexión habituales cortan a los 2 a 5 segundos y devuelven un error al usuario, tuve que subir `connectionTimeoutMillis` a `25_000`.

## Partida real de D&D 5e, simulación de pico de 30 jugadores concurrentes y conversión a AlloyDB Standard

Una vez desplegado todo nuestro sistema abrimos **DungeonVault** a la izquierda y la **Pestaña 1 del Monitor de Servidor y AlloyDB** a la derecha.

```mermaid
flowchart TD
    Browser["Vista Dividida 50/50 (/split)"] -->|"Izquierda: Partida D&D 5e"| CR1["Cloud Run: dungeonvault-player"]
    Browser -->|"Derecha: Telemetría y Carga"| CR2["Cloud Run: dungeonvault-ops"]
    CR1 -->|"pg.Pool sobre PSC (10.20.0.2)"| ADB["AlloyDB (PostgreSQL 18)"]
    CR2 -->|"pg.Pool sobre PSC (10.20.0.2)"| ADB
    ADB --- E1["Express (1 vCPU · Scale-to-Zero)"]
    E1 -->|"--cpu-count=2"| E2["Express (2 vCPU · Scale-to-Zero)"]
    E2 -->|"--no-enable-express"| S["Standard (2 vCPU · backups continuos)"]
```

<figure class="prose-media">
  <video controls autoplay loop muted playsinline preload="metadata" width="1920" height="1080" poster="/images/blog/dungeonvault-alloydb-part1/01-express-idle-tavern.png" aria-label="Prueba en pantalla dividida sobre Cloud Run y AlloyDB Express">
    <source src="/images/blog/dungeonvault-alloydb-part1/01-express-to-ha-demo.mp4" type="video/mp4" />
    <img src="/images/blog/dungeonvault-alloydb-part1/01-express-to-ha-demo.gif" alt="Prueba en pantalla dividida sobre Cloud Run y AlloyDB Express" loading="lazy" width="1120" height="630" />
  </video>
</figure>

Primero simulamos una partida normal: tirar iniciativa para el grupo, hacer una prueba de Sigilo con Ventaja (`2d20`), lanzar una _Fireball (`8d6`)_ con el mago Tharivol y recibir el contraataque del Dragón Rojo Adulto... La instancia de Express con 1 vCPU procesa las peticiones sin despeinarse (`p50 = 3-6 ms`). Incluso simulando **10 jugadores concurrentes** Express aguanta bien y procesa picos de **2.238,8 escrituras/s** sin errores con `p50 = 3,16 ms` y `p95 = 12,72 ms`.

A continuación simulamos un pico mayor —**30 jugadores concurrentes lanzando `500 INSERTs` en paralelo** mientras seguíamos tirando dados en nuestra mesa de juego a la izquierda:

<img
  src="/images/blog/dungeonvault-alloydb-part1/01-express-viral-raid-complete.png"
  alt="Prueba de estrés de 30 jugadores concurrentes junto a DungeonVault sobre AlloyDB Express"
  width="1920"
  height="1080"
  loading="lazy"
  decoding="async"
/>

Express completó todas las transacciones sin errores aunque al abrir las 30 conexiones en frío se vio afectado inicialmente el ratio de escrituras (~`93,1–100` escrituras/s). Al contar con una única vCPU se aprecia fácilmente el incremento en los tiempos de latencia (`p95 = 2.162,73 ms`, `p99 = 2.167,69 ms`). Esa subida en `p95` es justo el indicador práctico que nos avisa de que toca escalar.

AlloyDB Express nos permite de manera sencilla escalar nuestra instancia de 1 vCPU a 2 vCPU con un simple comando y prácticamente en caliente:

```bash
gcloud beta alloydb instances update dungeonvault-primary \
  --cluster=dungeonvault-cluster \
  --region=europe-west2 \
  --cpu-count=2
```

Sin embargo, una vez alcanzado ese tope de 2 vCPU si queremos seguir escalando nuestro clúster tenemos que hacer el cambio a AlloyDB Standard. Esta migración podemos realizarla sin modificar tablas ni cambiar la IP privada `10.20.0.2` desactivando el modo Express en el clúster, sin embargo es necesario tener en cuenta que este proceso de migración sí que conlleva una parada del servicio que dejará de estar disponible en torno a unos 20 a 30 minutos y que además no es reversible, por lo que no sería posible después pasar la misma base de datos nuevamente a Express.

```bash
gcloud beta alloydb clusters update dungeonvault-cluster \
  --region=europe-west2 \
  --no-enable-express
```

En esta tabla se encuentran recogidos los valores obtenidos durante las diferentes pruebas llevadas a cabo usando siempre la misma IP `10.20.0.2`, sin tocar `DATABASE_URL` ni redesplegar Cloud Run, únicamente siguiendo el proceso de incremento de CPU y la migración a Standard:

| Métrica (`europe-west2`, PostgreSQL 18)            | AlloyDB Express (`1 vCPU`)                                              | AlloyDB Express (`2 vCPU`, escalado _in-place_)        | AlloyDB Standard (`2 vCPU`, convertido _in-place_)                 |
| :------------------------------------------------- | :---------------------------------------------------------------------- | :----------------------------------------------------- | :----------------------------------------------------------------- |
| Tiempo de alta / conversión                        | **4–9 segundos**                                                        | **3m 35s** (`215 s`, ~4 s reinicio PG)                 | **34m 48s** (`2.088 s`, con **`22m 51s` de corte SQL**)            |
| Primera petición tras >50m inactivo                | **1.428,29 – 1.473,55 ms** (`Scale-to-Zero` \$0/h)                      | **`Scale-to-Zero` (\$0/h) conservado**                 | Siempre encendido (`24,81 ms` ping)                                |
| 500 escrituras (`30` hilos, pool caliente / frío)  | **121 ms** _(5.370 ms abriendo 30 TLS en frío)_ (`0` errores)           | **92 ms** (`0` errores)                                | **93 ms** (`0` errores)                                            |
| Rendimiento en ráfaga (`500` `INSERT`s)            | **4.132,2 escrituras/s** _(93,1 escrituras/s en frío)_                  | **5.434,8 escrituras/s**                               | **5.376,3 escrituras/s**                                           |
| Latencia `500` escrituras (`p50` / `p95` / `p99`)  | **6,58 / 12,75 / 19,13 ms** _(150,47 / 2.162,73 / 2.167,69 ms en frío)_ | **4,94 / 8,88 / 11,20 ms**                             | **4,91 / 10,45 / 15,46 ms**                                        |
| Carga sostenida: `3.000` escrituras (`30` hilos)   | **1.140 ms** (**2.631,6 escrituras/s**, `p95: 53,29 ms`)                | **598 ms** (**5.016,7 escrituras/s**, `p95: 14,04 ms`) | **586–645 ms** (**4.651–5.119 escrituras/s**, `p95: 12,3–15,7 ms`) |
| Alta concurrencia: `3.000` escrituras (`60` hilos) | **1.820 ms** (**1.648,4 escrituras/s**, `p99: 457,18 ms`)               | **~650 ms** (**~4.600 escrituras/s**, tope `2 vCPU`)   | **660 ms** (**4.545,5 escrituras/s**, `p99: 58,84 ms`)             |

Comparando los datos podemos comprobar que la versión Express con 2 vCPU tiene un rendimiento muy similar al de la versión Standard, por lo que parece que, al menos a día de hoy, las limitaciones del producto no afectan al rendimiento y únicamente afectan a la falta de ciertas funcionalidades y a no poder escalar más allá.

## Limitaciones oficiales en la documentación y sorpresas encontradas al desplegarlo

En la [descripción general oficial de AlloyDB Express](https://docs.cloud.google.com/alloydb/docs/express-overview?hl=es-419&utm_campaign=deveco_gdemembers&utm_source=deveco), Google ya avisa de los límites principales de esta modalidad: exclusivamente PostgreSQL 18 en una única máquina zonal de 1 o 2 vCPU (4 u 8 GB de RAM), sin Read Pools ni alta disponibilidad multizona, conversión irreversible hacia Standard, `max_connections` fijado en `200`, motor columnar limitado a `400 MB` sin auto-columnarización, tope de 20 GB de almacenamiento (si llenas los 20 GB se bloquean las escrituras nuevas), sin backups/PITR/CMEK/SLA y conexión únicamente mediante Private Service Connect o DNS público en lugar de VPC peering. Personalmente, que apueste por PSC me parece un acierto viendo cómo Google Cloud está migrando sus servicios a PSC para quitarse los problemas clásicos de _peering_ transitivo entre redes.

Además de esas limitaciones, al desplegar el proyecto nos encontramos con cinco detalles prácticos muy importantes:

1. **La conversión de Express a Standard exige planificar ~35 minutos de ventana de mantenimiento:** Como hemos comentado, ampliar nuestra instancia de `1` a `2 vCPU` _manteniéndonos dentro de Express_ tardó **3m 35s (`215 s`, con ~4 s de micro-reinicio SQL)**. En cambio, ejecutar `--no-enable-express` para convertir el clúster a AlloyDB Standard tardó **34m 48s (`2.088 s`)** y dejó desconectado el puerto SQL durante **22m 51s** en la migración mientras aprovisionaba _Continuous Backup_ y _Point-in-Time Recovery_.
2. **Todavía no hay ninguna región dentro de la Unión Europea para cumplir con políticas de GDPR:** La única región de Europa en la que está actualmente disponible el servicio Express es `europe-west2`, que está en Londres y por lo tanto fuera de la UE y del EEE. Esto supone que cualquier empresa que restrinja la política de organización `constraints/gcp.resourceLocations` a `in:eu-locations` no podrá crear clústeres Express por ahora.
3. **Conviene pasar `--database-flags` directamente en `instances create`:** Si creas la instancia sin flags e intentas actualizarla justo después del alta, la API devuelve `HTTP 400: background setup in progress` durante unos dos minutos (y activar `pglogical` más adelante fuerza un reinicio). Pasando `--database-flags` en el propio `gcloud beta alloydb instances create`, tanto `parameterized_views` como `pglogical` quedaron activos a la primera en **2 segundos**.
4. **Fricción en el "Día 2" al importar en Terraform:** Si creas un prototipo Express por CLI y semanas después lo conviertes a Standard desde consola, importarlo después en los módulos estándar de Terraform obliga a cuadrar con mucho cuidado la configuración de PSC, PostgreSQL 18 y bloques de backup para evitar que Terraform proponga recrear el clúster.
5. **Limitaciones del entorno de desarrollo:** Durante el desarrollo decidí intentar utilizar la base de datos más parecida y para ello contamos con contenedores Docker con AlloyDB Omni. Sin embargo descubrí que la versión 18 no se encontraba disponible en Docker Hub. Parece que desde hace un tiempo la publicación de imágenes dejó de hacerse ahí y es necesario registrarse en un formulario previamente para poder tener acceso a ellas. En mi caso decidí limitarme a la `17-bookworm` para ahorrarme ese paso y no complicarme más durante el desarrollo y las pruebas.

En la **[Parte 2](/blog/dungeonvault-protegiendo-oraculo-dnd-alloydb-mcp-toolbox/)** vemos cómo las **Vistas Seguras Parametrizadas de AlloyDB** y **MCP Toolbox** evitan que el chat con Gemini de _DungeonVault_ filtre las notas secretas del Dungeon Master. Tienes todo el código en [GitHub: DungeonVault](https://github.com/lauramorillo/dungeon-vault); cualquier duda o comentario, puedes escribirme en [Twitter/X](https://twitter.com/laura_morillo) o [LinkedIn](https://www.linkedin.com/in/lauramorillovelarderodriguez/).
