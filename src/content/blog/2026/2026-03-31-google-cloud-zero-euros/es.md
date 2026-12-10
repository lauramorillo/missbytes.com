---
title: "Resolviendo problemas con Google Cloud… y cero euros 🏊‍♀️☁️"
description: "Cómo una lesión en invierno me llevó a construir un sistema serverless para monitorizar el aforo de las piscinas cubiertas de Zaragoza con Cloud Functions, Firestore, Cloud Scheduler y Terraform por 0 €/mes."
urlSlug: "resolviendo-problemas-google-cloud-cero-euros"
pubDate: 2026-03-31
lang: "es"
translationKey: "google-cloud-zero-euros"
originalLang: "en"
isTranslated: true
source: "medium"
originalUrl: "https://medium.com/@laura.morillovelarde/solving-problems-with-google-cloud-and-zero-euros-%EF%B8%8F-%EF%B8%8F-05c7cf0a7d13"
heroImage: "/images/blog/google-cloud-zero-euros/architecture.png"
tags: ["google-cloud", "cloud-functions", "firestore", "terraform", "free-tier"]
---

Este invierno me lesioné y tuve que parar mis entrenamientos habituales: nada de pádel, nada de correr, nada con impacto. Así que, como buena *maña*, revisé mis opciones y descubrí las **piscinas municipales cubiertas**, mi mejor alternativa para mantenerme activa.

El problema apareció enseguida: **¿habrá calle libre?** Las piscinas cubiertas de Zaragoza tienen aforo limitado y a ciertas horas se llenan bastante. El Ayuntamiento publica los datos de ocupación en tiempo real en [piscinaszaragoza.provis.es/aforos/web](https://piscinaszaragoza.provis.es/aforos/web), pero la web es… digamos *funcional*. Una tabla con números. Sin histórico. Sin tendencias. Sin forma de planificar.

Así que hice lo que haría cualquier persona razonable: **montar mi propio sistema de monitorización de piscinas**. ¿Y lo mejor? **Cuesta exactamente 0 € al mes**. Sí, cero. Gratis. El *free tier* ataca de nuevo.

## La idea: de una tabla HTML a un panel inteligente

Lo que quería era sencillo en concepto pero muy agradecido de construir:

1. **Extraer automáticamente** los datos de ocupación de las piscinas municipales (*scraping*).
2. **Guardar un histórico** para detectar tendencias a lo largo del tiempo.
3. **Visualizarlo todo** en un dashboard cómodo donde consultar la mejor hora para ir a nadar.

¿Las reglas del juego? Todo herramientas gratuitas. Todo *serverless*. Todo desplegable con un único comando. **Porque sí, se puede.**

## La arquitectura: serverless y gratuita

![Diagrama de infraestructura mostrando las piezas del sistema: scraper, base de datos, dashboard y despliegue gestionado con Terraform](/images/blog/google-cloud-zero-euros/architecture.png)
*Diagrama de infraestructura: scraper, base de datos, dashboard y gestión completa con Terraform*

Este es el esqueleto del sistema. Vamos pieza por pieza:

### 🕷️ El Scraper: una Cloud Function que hace web scraping

El corazón del sistema es una **Cloud Function en Python** que cada 15 minutos se conecta a la web del Ayuntamiento, parsea la tabla HTML y extrae los datos de cada piscina: nombre, aforo máximo y ocupación actual.

Un detalle importante: el scraper no se invoca directamente. Lo orquesta **Cloud Scheduler** con la expresión cron `*/15 7-21 * * *`, es decir, cada 15 minutos *pero únicamente en horario de apertura* (de 7:00 a 21:00). ¿Para qué gastar invocaciones a las 3 de la madrugada? Exacto.

> 📎 **¿Por qué separar el scraper del dashboard?** Si hiciéramos scraping bajo demanda cada vez que alguien entra a la web, saturaríamos la fuente original y la carga sería lentísima. Al separarlos, el dashboard simplemente *lee* de Firestore: carga instantánea para quien consulta.

### 🔥 La base de datos: Firestore en modo nativo

Aquí se pone interesante. Necesitaba una base de datos que cumpliera tres requisitos:

- **Flexible**: no quería definir esquemas rígidos de entrada.
- **Gratuita**: tenía que entrar holgadamente en el *free tier*.
- **Integrada**: sin configurar drivers complejos ni conexiones externas.

**Cloud Firestore** cumple los tres con nota. En la capa gratuita de GCP tienes **20.000 escrituras y 50.000 lecturas al día gratis**, más que de sobra para un scraper que escribe ~300 documentos diarios (6 piscinas × 60 ejecuciones) y un dashboard con tráfico moderado.

Cada lectura se guarda como un documento plano con su marca temporal:

```text
📁 pool_readings/
  └── {auto-id}
       ├── timestamp: 2026-01-15T11:30:00
       ├── name: "CDM Alberto Maestro"
       ├── capacity: 120
       └── current_occupation: 83
```

¿Es la estructura ideal para series temporales masivas? No. ¿Es perfecta para un MVP que *funciona de verdad*? **Rotundamente sí.**

### 📊 El Dashboard: servido desde otra Cloud Function

El dashboard es la cara visible del sistema: una **segunda Cloud Function** que lee los datos de Firestore y renderiza una página web con gráficas interactivas.

Tiene tres secciones principales:

- **Ocupación en tiempo real**: Tarjetas con barras de progreso animadas e indicadores de estado (Bajo / Medio / Alto).
- **Planificador semanal**: Gráfica de líneas con la ocupación media por hora y día de la semana (últimas 4 semanas).
- **Comparativa diaria**: Todas las piscinas comparadas por porcentaje de ocupación en un día concreto.

Lo que más me gusta es el **indicador de tendencia**: compara el aforo actual con la media histórica de esa misma hora y día de la semana, diciéndote si hay más o menos gente de lo habitual. Cuando ves un **-30 % respecto a lo habitual** en verde… *esa* es la señal para coger el bañador y salir. 🏃‍♀️

> 📎 **Sobre el código:** Toda la implementación (scraper, dashboard y plantillas) fue generada apoyándome en **Antigravity**. La experiencia de desarrollar un proyecto completo con IA como copiloto da para artículo propio. 🤖

### 🏗️ Terraform: porque la infraestructura está versionada o no existe

Todo el despliegue —ambas Cloud Functions, Cloud Scheduler, Firestore, las Service Accounts con permisos mínimos y las APIs necesarias— está definido en **Terraform**. Y no es un capricho de ingeniería: es una necesidad.

¿Por qué? Porque con 6 archivos `.tf` puedo:

1. Reproducir exactamente el mismo entorno en otro proyecto de GCP con un solo `terraform apply`.
2. Mantener el historial de infraestructura en Git (¡revisiones de código para infraestructura!).
3. Destruir y recrear todo el entorno sin miedo.

```hcl
resource "google_cloudfunctions2_function" "function" {
  name     = "zaragoza-pools-scraper"
  location = var.region

  build_config {
    runtime     = "python310"
    entry_point = "main"
  }

  service_config {
    max_instance_count = 1
    available_memory   = "256M"
    timeout_seconds    = 60
  }
}
```

> 📎 **Un buen detalle de seguridad**: el scraper usa una Service Account con `roles/datastore.owner` (necesita leer y escribir), mientras que el dashboard usa otra Service Account independiente con `roles/datastore.viewer` (solo lectura). Principio de mínimo privilegio, incluso en proyectos pequeños. Los buenos hábitos importan.

## La factura: un total de 0 €

Esto es lo que consumo al mes dentro del *free tier* de Google Cloud:

- **Cloud Functions**: ~1.800 invocaciones/mes (scraper) + visitas al dashboard. *(Límite gratuito: 2 millones de invocaciones/mes)*.
- **Cloud Firestore**: ~9.000 escrituras/mes + lecturas del dashboard. *(Límite gratuito: 600.000 escrituras + 1.500.000 lecturas/mes)*.
- **Cloud Scheduler**: 1 tarea programada. *(Límite gratuito: 3 jobs gratuitos)*.
- **Cloud Storage**: 1 archivo ZIP con el código fuente (unos pocos KB). *(Límite gratuito: 5 GB)*.
- **Red**: Tráfico mínimo dentro de `europe-west1`. *(Límite gratuito: 1 GB de salida/mes)*.

**Total: 0,00 €.** Sin trampa ni cartón. La capa gratuita de GCP es extraordinariamente generosa para este tipo de aplicaciones.

## Qué aprendí (y qué haría distinto)

### ✅ Lo que salió muy bien

- **Separar scraper y dashboard** fue clave. Al tener dos funciones independientes, el panel carga en milisegundos leyendo solo de Firestore.
- **Terraform desde el día 1**. Me ahorró horas de clics en la consola de GCP y permite replicar el proyecto entero con un `terraform apply`.
- **El free tier da para muchísimo**. Para un proyecto personal así no hace falta gastar ni un céntimo.

### ⚠️ Lo que mejoraría

- **El scraping es frágil por naturaleza**. Si el Ayuntamiento cambia una clase CSS en la tabla, el parser se rompe.
- **Firestore no es ideal para series temporales a largo plazo**. Si el histórico creciera durante años, convendría añadir un proceso de agregación o llevar las lecturas a **BigQuery**, que también tiene *free tier*… 👀
- **Una API municipal de datos abiertos** haría que todo esto fuera mucho más robusto y sostenible.

## ¿Y ahora qué?

Este proyecto nació como un *side project* de rehabilitación para no plantarme en una piscina abarrotada y elegir la mejor franja del día para ir a nadar, pero terminó siendo un ejemplo redondo de todo lo que puedes construir gratis en Google Cloud:

- **Scraping automatizado** con Cloud Functions + Cloud Scheduler.
- **Base de datos NoSQL** con Firestore.
- **Dashboards visuales**.
- **Infraestructura reproducible** con Terraform.
- **Código asistido por IA** con Antigravity.
- **Todo por 0 €/mes.**

El código es open source y está disponible en [GitHub (`lauramorillo/zaragoza_pools`)](https://github.com/lauramorillo/zaragoza_pools). Si te animas a montar algo parecido para las piscinas o centros deportivos de tu ciudad, ¡me encantará verlo! 🏊‍♀️
