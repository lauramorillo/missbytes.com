---
title: "Charla6: Discovering Groovy with Alberto Vilches"
description: "A few days ago, I found out through a post on David Bonilla's blog about a new initiative they were starting at SixServix for practical Friday afternoon talks."
urlSlug: "charla6-discovering-groovy-with-alberto-vilches"
pubDate: 2011-03-06
lang: "en"
translationKey: "wp-charla6-conociendo-groovy-con-alberto-vilches"
originalLang: "es"
isTranslated: true
source: "wordpress"
originalUrl: "https://blog.missbytes.com/?p=134"
heroImage: "/images/blog/wp/2011-03-img_20110304_155522.jpg"
tags: ["charla6", "events", "resumen"]
---

A few days ago, I found out through a [post](http://sixservix.com/blog/david/2011/03/01/alberto-vilches-groovy/) on [David Bonilla](http://twitter.com/david_bonilla)'s blog about an initiative they were launching at [SixServix](http://sixservix.com/es/). Faced with training needs, rather than signing up for courses that in most cases don't really fit what they're looking for, the idea is to invite practitioners working directly with the topics they want to learn about for Friday afternoon sessions—aiming for a more open format than a traditional lecture and tackling problems from a hands-on perspective. I think it's a fantastic initiative, and what I like best is that they don't keep it strictly internal for their employees: they open the door to a handful of outside guests as well, even if space constraints mean invitations have to be limited.

The person tasked with kicking off this initiative was [Alberto Vilches](http://twitter.com/albertovilches), who had the tough job of pitching Groovy and Grails to a roomful of Java developers somewhat reluctant to switch (or at least playing reluctant to give Alberto a hard time!).

<!--more-->Some people tuned in live through a dedicated streaming page set up for the occasion, and a few even sent in remote questions for David Bonilla to relay. If you missed it, don't worry—you can watch the recording [here](http://www.ustream.tv/recorded/13082370). Only the first five minutes or so are missing, lost to first-time live-broadcast jitters.

Alberto began by telling us about his background with Java and how he made the leap to Groovy.

He talked about what people like about Java: its C-style syntax without pointers and with garbage collection, plus being cross-platform and object-oriented. For Java web development, you have Servlets, JSP, JDBC... and plenty of other tools that make it a solid language for the web. Later on, lots of patterns and J2EE frameworks emerged to make life easier, though at times they offered solutions to problems people didn't actually have—introducing extra complexity and heavy reliance on whichever IDE you used. Open source stepped in with plenty of answers for those pain points (Maven, Ant, Hibernate, Struts, Spring), yet development still wasn't particularly fast.

What was needed was a solution enabling true [RAD](http://en.wikipedia.org/wiki/Rapid_application_development): applications had to be built, and built *now*. Grails was born in this context to fill the gap Java left open—rapid application development on the JVM.

Grails uses Groovy as its primary language (though you can seamlessly use Java classes too), leverages proven MVC tools like Spring MVC under the hood, uses GSP files instead of JSPs for views (though JSPs are still supported), comes with built-in testing tools, and is highly extensible through plugins. On top of that, it's more fun than plain Java: because you write far less boilerplate code, you spend less time typing ceremony and more time thinking about business problems—and fewer lines of code also mean fewer places for bugs to hide and fewer lines to inspect when one does crop up.

Alberto walked us through the structure of a Grails application—built around convention over configuration—covering its controllers, services, views, and domain classes, and ran through live examples so we could see each piece in action.

Several really interesting questions came up during the talk:

- What other options exist for rapid application development in the Java ecosystem? According to Alberto, the closest equivalent is the [Play](http://www.playframework.org/) framework, which brings many of the same ideas as Grails, followed by [Spring Roo](http://www.springsource.org/roo), which scaffolds project structure for you—though in his view neither matches Grails or competes with its development speed.

- Doesn't being a dynamic language make bugs harder to catch? It certainly can make certain errors harder to spot at compile time, which is why writing thorough unit tests is essential—dynamic languages force you to be much more disciplined about testing. And if you inherit a poorly built dynamic application with no tests, you're often better off rewriting it, because otherwise you're in for serious trouble.

- Can you avoid anemic domain models in Grails? His answer was that there's nothing stopping you, since you can add whatever business methods you want directly onto domain classes—though I would have loved to dig deeper into that topic, because I think there's quite a bit more nuance to it, not just around adding methods, but around delegating to collaborators injected into domain objects. I hope to explore this further soon, as it's something I'm wrestling with right now and still figuring out how best to handle.

- Grails or Rails? Grails' big advantage over Rails is that it runs on the Java Virtual Machine, letting you tap into the massive Java ecosystem and community behind it, while offering a much gentler learning curve if you're coming from Java.

I thought it was a terrific talk and walked away with several clear takeaways that come in very handy for the work I'm doing at [Wiseri](http://twitter.com/wiseri). They plan to refine the format gradually to make future sessions even more collaborative, though given the introductory nature of this first talk there wasn't much room for hands-on group work beyond walking through practical demos and fielding questions from both the in-person audience and the virtual attendees—who peaked at 22 concurrent viewers!

Huge kudos to SixServix for organizing events like this—and for the fantastic catering that served as both lunch and an afternoon spread after the talk. I hope I get the chance to attend future sessions, though I'll try not to hog a spot every single time!

![Attendees chatting around a catering table with snacks, Spanish omelette, and drinks after the Charla6 talk at SixServix](/images/blog/wp/2011-03-img_20110304_155522.jpg)

![Handwritten sign reading Publicidad sutil with an arrow pointing to the printed SixServix logo on the wall](/images/blog/wp/2011-03-img_20110304_155739.jpg)
