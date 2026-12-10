---
title: "Entrenando para entrevistas técnicas con IA"
description: "Explorando Google MakerSuite y la API de PaLM para generar preguntas de entrevista técnica adaptadas a una oferta real y evaluar nuestras respuestas."
urlSlug: "entrenando-para-entrevistas-con-ia"
pubDate: 2023-10-15
lang: "es"
translationKey: "training-interviews-ai"
originalLang: "en"
isTranslated: true
source: "medium"
originalUrl: "https://medium.com/@laura.morillovelarde/training-for-interviews-with-ia-f0d5fd3c4d70"
heroImage: "/images/blog/training-interviews-ai/step-1.png"
tags: ["ai", "machine-learning", "makersuite", "interviews", "career"]
---

> **Nota:** Recuerda siempre que estas herramientas son experimentales y conviene revisar con criterio los resultados en cada caso. Esta es una prueba de concepto para aplicar nuevas herramientas de IA generativa a una necesidad cotidiana real.

Este verano tuve la oportunidad de empezar a trastear con **MakerSuite**, una herramienta de Google que permite explorar las posibilidades de la API de PaLM desde una interfaz muy sencilla.

No soy experta en inteligencia artificial (lo mío es el cloud 😜), pero quería probar algo que pudiera resultar útil de verdad y se me ocurrió poner a prueba los modelos de lenguaje como asistente para preparar entrevistas técnicas.

Esta es su interfaz principal por si no la conoces:

![Página principal de MakerSuite con opciones para trabajar con prompts de texto, datos o chat](/images/blog/training-interviews-ai/step-1.png)

## Paso 1: Generar preguntas técnicas a medida de la oferta

El primer paso consiste en usar la opción **Text Prompt**, darle toda la información posible sobre la oferta de empleo a la que queremos presentarnos y pedirle que extraiga una lista de 10 posibles preguntas de entrevista técnica. Cuanto más detallada sea la descripción del puesto, mejor afinará sobre qué pueden preguntarnos.

Como ejemplo utilicé una oferta de Data Scientist en Seedtag con el siguiente prompt:

```text
Proporciona 10 preguntas técnicas que podrían utilizarse en una entrevista técnica para esta oferta de empleo: (descripción completa de la oferta)
```

![Prompt en MakerSuite extrayendo 10 preguntas técnicas a partir de una oferta de Data Scientist](/images/blog/training-interviews-ai/step-2.png)

La lista de preguntas que devuelve ya es un punto de partida estupendo para practicar:

1. ¿Cuál es la diferencia entre aprendizaje supervisado y no supervisado?
2. ¿Cuáles son los principales tipos de algoritmos de machine learning?
3. ¿Cómo evalúas el rendimiento de un modelo de machine learning?
4. ¿Cuáles son los principales retos al trabajar con Big Data?
5. ¿Cómo gestionas los valores faltantes en los datos de entrenamiento?
6. ¿Cómo tratas los valores atípicos (*outliers*) en tus datos de entrenamiento?
7. ¿Cómo evitas el *overfitting* y el *underfitting* en tus modelos?
8. ¿Cómo despliegas un modelo de machine learning en producción?
9. ¿Cómo monitorizas un modelo de machine learning en producción?
10. ¿Cuáles son las tendencias actuales en machine learning?

## Paso 2: Practicar y evaluar nuestras respuestas

Ahora que tenemos preguntas concretas, toca poner a prueba nuestras respuestas. Empecé con la pregunta 4 creando un segundo prompt:

```text
Dado que una persona candidata a esta oferta de empleo: (descripción completa de la oferta)
responde durante la entrevista a la pregunta "¿Cuáles son los principales retos al trabajar con Big Data?"
con esta respuesta: (tu respuesta completa).
¿Cómo valorarías su respuesta?
```

Imaginemos que damos una respuesta escueta como *«Uno de los retos es que necesitas mucha infraestructura para manejarlo»*. Veamos qué puntuación obtendríamos:

![Respuesta de evaluación con una puntuación de 3 sobre 5 y sugerencias detalladas sobre qué puntos añadir para completar la respuesta](/images/blog/training-interviews-ai/step-3.png)

Vemos enseguida por qué una respuesta tan corta se quedaría justa (3 sobre 5) y, sobre todo, qué aspectos clave deberíamos mencionar para dar una respuesta mucho más sólida.

## Paso 3: Pasar del prototipo al código

Una de las mejores cosas de MakerSuite es lo fácil que resulta convertir estas pruebas manuales en un script o aplicación propia: basta con pulsar **Get Code** arriba a la derecha y elegir si preferimos el código en `cURL`, `JavaScript`, `JSON` o `Python`.

![Botón Get Code en la esquina superior derecha de MakerSuite](/images/blog/training-interviews-ai/step-4.png)

![Código autogenerado listo para integrarse en un script o aplicación](/images/blog/training-interviews-ai/step-5.png)

A partir de ahí, automatizar todo un simulador interactivo de entrevistas está a solo unas líneas de código.
