---
title: "Predicción de ventas con BigQuery y Vertex AI"
description: "Cómo utilizamos Google Cloud combinando BigQuery con AutoML Tabular de Vertex AI para predecir los pedidos mensuales de una empresa deportiva durante el próximo año sin requerir experiencia profunda en IA."
urlSlug: "prediccion-ventas-bigquery-vertex-ai"
pubDate: 2025-03-01
lang: "es"
translationKey: "sales-forecasting-bigquery-vertex-ai"
originalLang: "es"
isTranslated: false
source: "medium"
originalUrl: "https://medium.com/@laura.morillovelarde/predicci%C3%B3n-de-ventas-con-bigquery-y-vertex-ai-514213a2d39f"
heroImage: "/images/blog/sales-forecasting-bigquery-vertex-ai/step-1.png"
tags: ["bigquery", "vertex-ai", "machine-learning", "predictions", "google-cloud"]
---

La predicción precisa de las ventas es crucial para cualquier empresa: anticipar la demanda ayuda a optimizar el inventario, planificar campañas de marketing efectivas y asegurar una gestión eficiente de los recursos. Por ello hemos querido poner a prueba las capacidades de Google Cloud para llevar a cabo estas tareas sin tener grandes conocimientos previos de inteligencia artificial dentro del `#VertexAISprint`.

En este artículo explicaremos cómo hemos utilizado Google Cloud Platform (GCP), combinando la potencia de **BigQuery** con la facilidad de uso de **Vertex AI**, para predecir la cantidad de pedidos mensuales de una empresa de deportes durante el próximo año.

## 1. Almacenamiento y preparación de datos

La clave para poder llevar a cabo cualquier entrenamiento con inteligencia artificial está en los datos que vamos a darle para que aprenda de ellos.

En esta ocasión he contado con la colaboración de [Univolution](https://www.univolution.com/), empresa especializada en el tratamiento de datos geolocalizados y la creación de modelos de expansión y crecimiento de negocios.

Partiendo de una base de datos de más de un millón de clientes y más de tres millones de ventas realizadas a lo largo de casi 5 años, se llevó a cabo un proceso de normalización basado en la tecnología que Univolution utiliza en sus proyectos para integrar en un único dataset de BigQuery:

- La información de las ventas realizadas.
- La cantidad de clientes nuevos y totales para cada uno de los municipios en los que la empresa opera.
- Información socioeconómica y deportiva relevante sobre dichos municipios que ayude a entender el potencial de crecimiento (número de habitantes, equipos de fútbol del municipio en primera o segunda división, etc.).

Es importante que dentro del conjunto de datos generado tengamos un campo con formato fecha o `timestamp`. En nuestro caso decidimos que la agrupación sería mensual y establecimos en el campo `mes_date` el día 1 del mes correspondiente a las ventas agrupadas.

## 2. Exportación de datos de BigQuery a un conjunto de datos de Vertex AI

Una vez que los datos están limpios y preparados en BigQuery, es hora de llevarlos a Vertex AI para entrenar el modelo. Dentro de la sección de Vertex AI, en el apartado de [conjuntos de datos](https://console.cloud.google.com/vertex-ai/datasets) podemos realizar esta tarea.

![Creación del conjunto de datos en Vertex AI](/images/blog/sales-forecasting-bigquery-vertex-ai/step-1.png)
*Creación del conjunto de datos*

Como vemos en la imagen, podemos trabajar con diferentes tipos de conjuntos de datos: imágenes, tabulares, texto o vídeo. En nuestro caso partimos de una tabla de datos y mantuvimos en todo momento la región `europe-west1` (Bélgica) para conservar siempre los datos dentro del espacio europeo (aunque al tratarse de datos completamente anonimizados no teníamos restricciones por datos personales).

Con datos tabulares podemos entrenar algoritmos de regresión, clasificación o **predicción de series temporales (forecasting)**, que era el objetivo de esta prueba de concepto.

Una vez creado el dataset, integramos los datos directamente desde nuestra tabla de BigQuery (también podría hacerse subiendo archivos CSV locales o desde Cloud Storage).

![Inserción de datos en nuestro conjunto de datos desde BigQuery](/images/blog/sales-forecasting-bigquery-vertex-ai/step-2.png)
*Inserción de datos en nuestro conjunto de datos*

## 3. Entrenamiento del modelo AutoML con datos tabulares

**AutoML Tabular** de Vertex AI simplifica el entrenamiento de modelos de machine learning automatizando la selección de algoritmos, el ajuste de hiperparámetros y la ingeniería de características.

Para entrenar el modelo accedemos al [apartado de entrenamientos](https://console.cloud.google.com/vertex-ai/training/training-pipelines) de Vertex AI manteniendo la misma región, seleccionamos el dataset anterior y elegimos el método de entrenamiento deseado.

![Selección del método de entrenamiento en Vertex AI](/images/blog/sales-forecasting-bigquery-vertex-ai/step-3.png)
*Selección del método de entrenamiento*

A continuación configuramos los detalles del modelo: la **columna objetivo** (el valor futuro que queremos predecir), la **columna identificadora de series** y la **columna de marca temporal**. Un punto muy positivo de la consola es que en parámetros menos intuitivos para quienes no somos especialistas en ML —como la ventana de histórico— enlaza referencias directas para decidir qué valores conviene usar.

![Configuración de los detalles del modelo de series temporales](/images/blog/sales-forecasting-bigquery-vertex-ai/step-4.png)
*Configuración de los detalles del modelo*

Después seleccionamos las columnas que utilizará el modelo, indicando para cada una si estará disponible en el momento de realizar predicciones futuras y si actúa como **atributo** (estático a lo largo de la serie temporal) o **covariable** (variable a lo largo del tiempo).

![Opciones del modelo permitiendo el modelado de las columnas](/images/blog/sales-forecasting-bigquery-vertex-ai/step-5.jpg)
*Opciones del modelo para configurar cada columna*

Por último determinamos el presupuesto en horas de entrenamiento:

![Selección del tiempo de cómputo y coste asociado](/images/blog/sales-forecasting-bigquery-vertex-ai/step-6.png)
*Selección del tiempo de cómputo y coste asociado*

Dado que nuestro conjunto de datos contaba con unas **150.000 filas** correspondientes a más de **4.000 municipios**, establecimos el máximo recomendado para datasets de entre 100.000 y 1.000.000 de filas: **6 horas de cómputo**.

## 4. Evaluación y despliegue del modelo

Al completarse el entrenamiento, Vertex AI proporciona métricas de evaluación como el error cuadrático medio (**RMSE**), el error absoluto medio (**MAE**) y **$R^2$**. Revisamos estas métricas para comprobar si cumplen los requisitos de precisión antes de pasar a utilizar el modelo mediante una de estas dos vías:

1. **Desplegar a un endpoint:** Si necesitamos predicciones en tiempo real vía API, desplegamos un endpoint configurando el tipo de máquina o incluso dividiendo tráfico entre distintas versiones del modelo.

![Despliegue a un endpoint de un modelo en Vertex AI](/images/blog/sales-forecasting-bigquery-vertex-ai/step-7.png)
*Despliegue del modelo a un endpoint*

2. **Predicciones por lotes (*Batch predictions*):** Si no necesitamos respuesta en tiempo real, podemos lanzar [predicciones por lotes](https://console.cloud.google.com/vertex-ai/batch-predictions) en segundo plano sobre una tabla de entrada y recibir aviso por correo al terminar.

![Envío de predicciones por lotes a un modelo](/images/blog/sales-forecasting-bigquery-vertex-ai/step-8.png)
*Envío de predicciones por lotes*

## 5. Predicciones para el próximo año

Como buscábamos estimar los próximos meses para el análisis de mercado, optamos por la **predicción por lotes**, generando en BigQuery la tabla con las variables disponibles en tiempo de evaluación y fijando el día 1 de cada mes objetivo.

Cada lote contenía unas 5.000 peticiones y tardaba alrededor de media hora en completarse. Con esos resultados ya pudimos analizar los pedidos esperados por municipio y alinear el plan de marketing con las previsiones.

![Resultados de predicciones generadas por municipio](/images/blog/sales-forecasting-bigquery-vertex-ai/step-9.png)

## Precio

El mayor coste de todo el flujo está en el entrenamiento. Según el [listado público de precios de Vertex AI](https://cloud.google.com/vertex-ai/pricing#forecast), el entrenamiento de modelos de *forecasting* cuesta **21,25 \$/hora**; con nuestras 6 horas de entrenamiento, el coste total fue de **127,50 \$**.

Las predicciones por lotes, en cambio, resultan muchísimo más económicas: entre **0,02 \$ y 0,20 \$ por cada 1.000 puntos**. Como cada ejecución mensual evaluaba casi 5.000 puntos (uno por municipio), calcular cada mes completo quedó **por debajo de 1 \$**.

## Conclusión

Las herramientas actuales acercan cada vez más capacidades avanzadas de IA a cualquier equipo técnico. Combinando **BigQuery** y **Vertex AI** es posible construir previsiones reales de negocio sin necesitar un equipo dedicado de investigación en IA y con costes acotados.

*(En mi caso personal, gracias a Google por facilitarme los créditos para desarrollar este proyecto dentro del `#VertexAISprint`).*

La clave sigue estando siempre en la **calidad de los datos**: dedicar esfuerzo previo a su limpieza, normalización y estructura marca toda la diferencia.
