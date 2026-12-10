---
title: "Charla6: Conociendo Groovy con Alberto Vilches"
description: "Hace unos días me enteré por una entrada en el blog de David Bonilla de una iniciativa que estaban empezando en SixServix. La idea es que ante la necesidad de formación,..."
urlSlug: "charla6-conociendo-groovy-con-alberto-vilches"
pubDate: 2011-03-06
lang: "es"
translationKey: "wp-charla6-conociendo-groovy-con-alberto-vilches"
originalLang: "es"
isTranslated: false
source: "wordpress"
originalUrl: "https://blog.missbytes.com/?p=134"
heroImage: "/images/blog/wp/2011-03-img_20110304_155522.jpg"
tags: ["charla6", "events", "resumen"]
---

Hace unos días me enteré por una [entrada](http://sixservix.com/blog/david/2011/03/01/alberto-vilches-groovy/) en el blog de [David Bonilla](http://twitter.com/david_bonilla) de una iniciativa que estaban empezando en [SixServix](http://sixservix.com/es/). La idea es que ante la necesidad de formación, en lugar de buscar cursos que en la mayoría de los casos no se ajustan a sus necesidades, invitar a personas relacionadas con las materias de las que se quiera aprender para poder hacer unas charlas los viernes por la tarde intentando tener un formato más abierto que el de una simple conferencia y donde se analicen los problemas desde una perspectiva más práctica. Me parece una iniciativa muy buena y lo que más me gusta es que no lo limitan a sus empleados, sino que dejan abierta la puerta a invitar a algunas personas externas, aunque por motivos de espacio tienen que limitarse las invitaciones.

El encargado de inaugurar esa iniciativa fue [Alberto Vilches](http://twitter.com/albertovilches), que tuvo la difícil labor de vender Groovy y Grails a unos desarrolladores Java algo reacios a cambiar (¡o que se hacían los reacios a cambiar para ponérselo difícil a Alberto!).

<!--more-->Hubo gente que siguió en directo la charla a través de una página que se habilitó a tal efecto, e incluso algunos hicieron preguntas a distancia para que David Bonilla las retransmitiera. Pero si te lo perdiste no te preocupes, puedes encontrar el vídeo [aquí](http://www.ustream.tv/recorded/13082370). Apenas le faltan cinco minutillos que se perdieron por los nervios del directo y de la primera vez.

Albertó empezó a contarnos cómo era su relación con Java y cómo su paso a Groovy.

Lo que nos contó fue que de Java les gusta su sintaxis de estilo C pero sin punteros y con recolector de basura, también que es multiplataforma y ser un lenguaje orientado a objetos. Para desarrollo de aplicaciones web en Java se tienen Servlets, JSP, JDBC... y muchas otras herramientas que hacen que sea un lenguaje bueno para la web. Además, más adelante empezaron a aparecer muchos patrones y muchas cosas en J2EE que hacían la vida más fácil, pero que a veces ofrecían soluciones a problemas que no tenían, introduciendo complejidad y se dependía demasiado del IDE que se utilizara para desarrollar. Para esos temas el OpenSource aportó muchas soluciones (Maven, Ant, Hibernate, Struts, Spring) pero el desarrollo seguía sin ser demasiado rápido.

Así que se necesitaba una solución que permitiera hacer desarrollos [RAD](http://en.wikipedia.org/wiki/Rapid_application_development), había que hacer aplicaciones y hacerlas ya, y Grails nació en este contexto para cubrir el hueco que Java dejaba sin cubrir, el desarrollo RAD en Java, desarrollando aplicaciones utilizando la máquina virtual.

Grails utiliza como lenguaje principal Groovy, aunque también puedes utilizar clases Java, utiliza herramientas para el patrón MVC como Spring MVC, sus vistas en lugar de estar en ficheros JSP están en ficheros GSP (aunque también podemos utilizar ficheros JSP), tiene herramientas de testing y es muy extensible con plugins. Además es más divertido que Java porque como tienes que escribir menos código le dedicas menos tiempo a escribir código y más tiempo a pensar en los problemas del negocio, y también al haber menos líneas de código las posibilidades de cometer un error y las líneas a revisar cuando se produce uno son menos.

Alberto nos contó la estructura de una aplicación Grails, puesto que se basa en convención sobre configuración: sus controladores, sus servicios, sus vistas y sus clases de dominio y nos hizo algunos ejemplos para que viéramos los distintos elementos en acción.

Y durante la charla se plantearon algunas preguntas bastante interesantes:

- ¿Qué otras opciones se pueden encontrar para el desarrollo de aplicaciones rápidas en Java? Según Alberto lo más parecido que existe es el framework [Play](http://www.playframework.org/) que incluye muchas de las cosas que aporta Grails y lo siguiente más parecido S[pring Roo](http://www.springsource.org/roo), que te permite generar la estructura del proyecto, pero en su opinión ninguna es tan buena como Grails ni puede competir con él en velocidad de desarrollo.

- ¿No dificulta encontrar los errores que sea dinámico? Ciertamente puede dificultar encontrar algunos errores y por ello es realmente importante hacer muchas pruebas unitarias, ya que los lenguajes dinámicos te obligan a ser más disciplinado en ese tema. Y si tienes una aplicación muy mal hecha y sin tests, es mejor rehacerla ya que puedes tener serios problemas.

- ¿Se puede luchar contra el modelo anémico en Grails? Su respuesta fue que no hay ningún problema puesto que puedes añadirle a las clases del modelo cualquier método, aunque me hubiera gustado discutir más sobre ese tema porque creo que tiene bastante más miga, no sólo por los métodos que puedas crear, sino por poder delegar en colaboradores que le puedas inyectar. Espero tener la oportunidad de profundizar más en este tema ya que es algo a lo que me estoy enfrentando ahora y no tengo del todo claro cómo tratar.

- ¿Grails o Rails? La ventaja que tiene Grails frente a Rails es que corre sobre la máquina virtual de Java y te puedes aprovechar de la gran comunidad que tiene detrás, además de que la curva de aprendizaje viniendo de Java es menor.

A mí me pareció una charla estupenda y de la que pude sacar algunos puntos en claro que me vienen muy bien para el trabajo que tengo que hacer en [Wiseri](http://twitter.com/wiseri). El formato se irá refinando poco a poco para intentar hacerlo más colaborativo, pero dado el caracter introductorio que tenía esta charla creo que no había mucho margen de colaboración a parte de ir viendo de forma práctica las cosas y el ir introduciendo las preguntas tanto de los asistentes presenciales como de los asistentes virtuales ¡que en algunos momentos llegaron a ser 22!

Es de agradecer que se hagan cosas de este estilo y también el estupendo catering que tuvimos gracias a SixServix y que nos sirvió de comida y de merienda post-charla. Espero poder asistir a otras, ¡aunque intentaré no acaparar siempre una plaza para mí!

![Asistentes conversando alrededor de una mesa con aperitivos, tortilla y bebidas tras la sesión de Charla6 en SixServix](/images/blog/wp/2011-03-img_20110304_155522.jpg)

![Cartel escrito a mano con el texto Publicidad sutil y una flecha apuntando al logotipo impreso de SixServix](/images/blog/wp/2011-03-img_20110304_155739.jpg)
