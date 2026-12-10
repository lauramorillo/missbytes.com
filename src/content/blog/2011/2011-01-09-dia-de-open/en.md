---
title: "Open Space Day"
description: "Yesterday we held devopenmadrid, a new Open Space event, this time more focused on software development."
urlSlug: "open-space-day"
pubDate: 2011-01-09
lang: "en"
translationKey: "wp-dia-de-open"
originalLang: "es"
isTranslated: true
source: "wordpress"
originalUrl: "https://blog.missbytes.com/?p=86"
heroImage: "/images/blog/wp/2011-01-img_20110108_092453.jpg"
tags: ["devopenmadrid", "events"]
---

Yesterday we held #devopenmadrid, which was a new Open Space event, though more focused on software development.

If I'm not mistaken, the idea came up during the retrospective at [AOS2010](http://noessolocosadehombres.wordpress.com/2010/11/15/mi-agile-open-spain-2010/), where one of the points mentioned was that people had missed having more technical topics. That sparked the thought that maybe we could hold more events in this style without spending months organizing them or aiming for 200 or 300 attendees. No sooner said than done: [Jesús Jiménez](http://www.jjballano.es/) got down to work and proved that it doesn't take much to put one together. He found a venue where we could gather without looking for sponsors or anything—after all, what's 15 euros apiece! Thanks for the effort!

![Arrival](/images/blog/wp/2011-01-img_20110108_092453.jpg)

<!--more-->We started arriving bright and early to make the most of the day.

Turnout wasn't bad at all—around 50 of us showed up in the end—and as soon as everyone was there, we started proposing topics. This time I think we showed more restraint when pitching sessions and didn't end up with overwhelmingly many topics, yet there was still plenty to choose from throughout the day.

![Topic presentation](/images/blog/wp/2011-01-img_20110108_094230.jpg)

![Board](/images/blog/wp/2011-01-img_20110108_095928.jpg)

The initial agenda board was set up, and since there were still a few open slots—counting the hallway, the kitchen, the café next door, or anywhere else we could think of as meeting spots—it was left open so anyone who thought of a new topic was free to add it to the board. This time, following [Enrique Comba](http://twitter.com/ecomba)'s advice, we skipped voting altogether so we could get started faster; we simply placed every proposed session onto the board, and if a room swap was needed later because of crowd size, we just swapped rooms and that was that.

And off we went!

The first session I joined was titled ***"Doctor, Doctor... Anemic Model"*** and had been proposed by [Kinisoftware](http://twitter.com/kinisoftware) and [Jacegu](http://twitter.com/jacegu).

![Kinisoftware and Jacegu in Eden t-shirts seated in front of a projection screen facilitating the anemic model session](/images/blog/wp/2011-01-img_20110108_102959.jpg)

It kicked off with a simple, straightforward definition of what an anemic domain model is: having domain objects with nothing more than getter and setter methods and no further logic—pure data containers. We started discussing why this data model is problematic, and several arguments came up:

- You break encapsulation (what's the point of keeping a class's properties private if you're effectively making them public through getters and setters?).
- You're using classes as mere structs.
- You end up creating one layer of data containers and another layer to operate on those objects, pushing business logic far away from the data.

So what should we do to aim for a good domain model? For starters, follow the principles of ["Tell, Don't Ask" and the Law of Demeter](http://pragprog.com/articles/tell-dont-ask): tell objects to do things rather than asking them for pieces of their internal state.

A funny analogy [Alfredo Casado](http://twitter.com/alfredocasado) shared for this is paying at a checkout counter: you don't hand your wallet over to the cashier so they can take the money out themselves—you hand them the money directly. In the same way, our objects should be responsible for providing what's needed rather than handing out internal parts for some external caller to extract the information.

On that note, someone asked why getters were bad, and the answer was simple: getters aren't inherently bad—what's bad is using them to expose the internal attributes of a class so something outside can operate on them.

One pitfall we run into when trying to avoid anemic models, however, is ending up with overly large objects carrying too many responsibilities. The only real solution is staying in close contact with the customer/domain expert as much as possible to discover a sound domain design and look for small objects that answer small questions, instead of a single massive object that answers everything.

It's hard, but we have to try putting it into practice!

The next session I attended was ***"Mocking"***, proposed by [Emma](http://twitter.com/hell03610).

![Emma speaking from a circle of chairs while leading the discussion session on mocking and test doubles](/images/blog/wp/2011-01-img_20110108_114856.jpg)

This session started from the question of whether testing with mocks is a good idea or not. At first we didn't quite understand where the doubt was coming from, until we started clarifying terminology: before debating whether to mock or not, we had to go over the different kinds of [test doubles](http://www.martinfowler.com/bliki/TestDouble.html), which some of us hadn't been distinguishing strictly, though they meant different things in the framing of the talk:

- Stub: Lets you control the canned results returned by calls to an object.
- Mock: A test double that lets you define the calls expected to be made on an object. You define the expected calls before invoking the method under test, and then verify them in the assertions phase. Furthermore, if any unexpected call is made on the double that wasn't defined up front, the test fails.
- Spy: A test double that records the method calls made on it so you can verify in the assertions phase whether the desired calls took place. When unexpected methods are called, the test doesn't fail, and if a method returns a value, it returns a default value (such as `null`).

When should you use each one? It all depends on the problem in front of you: whether you want to verify which methods are called while making sure no extra calls happen beyond those you're checking, whether you only care that a specific call happens regardless of other calls, or whether you simply need an object to return a given result.

You also have to bear in mind that tests using mocks, stubs, or spies become coupled to the implementation, since changing the calls your code makes can cause the test to fail. Because of that, test doubles are helpful for driving code design and decoupling yourself from external integrations you don't control, but using them unchecked is dangerous because you can easily fall into creating far too many collaborators in your code.

There are also times when you're better off not reaching for a mocking framework at all and writing your own hand-rolled test double instead—in fact, that's a necessary technique when testing certain methods that mocking libraries won't let you stub, such as `toString`.

All in all, I think the takeaway from this session was that you should use each tool when you genuinely need it rather than using one everywhere just because you learned it—and that the best time to use test doubles is *before* writing the production code, because if you write them afterward, you're very likely to end up with a brittle test tightly coupled to the existing implementation that merely mirrors every call the code makes.

The next session I jumped into was ***"Expressive Code"***, also proposed by [Kinisoftware](http://twitter.com/kinisoftware) and [Jacegu](http://twitter.com/jacegu), who had been discussing it for a while with [Alberto Peña](http://twitter.com/plagelao) (whom the flu unfortunately kept in bed for most of the day).

![Small group of developers debating in a circle beside a staircase during the expressive code session](/images/blog/wp/2011-01-img_20110108_130240.jpg)

The idea behind this session was to talk about [Clean Code](http://www.amazon.com/Clean-Code-Handbook-Software-Craftsmanship/dp/0132350882), a book many believe should be handed to every programmer the moment they learn how to code.

One of the major topics covered was naming. Teaching people how to name things properly right from the start is crucial—if you can't put a good name on something, it's because you don't really understand what it does.

What if you're implementing a design pattern in a class—should you include the pattern name in the class name? That sparked quite a bit of debate: even though the book does it, doing so can sometimes lead to names that aren't truly meaningful in the domain.

And how long should names be? The sweet spot is striking a balance between length and expressiveness—and above all, keeping in mind that if words like "and" or "or" show up in a name, it's a sign that responsibilities need to be split up. The book imposes a 120-character line limit to prevent names from growing so long that they become unreadable.

How do you handle different levels of abstraction while keeping code readable like natural language? Obviously, writing code means there's going to be actual code, and sooner or later some parts have to hold our low-level algorithms. What matters is keeping a consistent level of detail within each level of abstraction so it reads smoothly horizontally, while allowing anyone reading the code who wants deeper detail on a specific part to navigate vertically down to more specific information. For instance, mixing levels of abstraction like this wouldn't be coherent:

> if (x + y == 4 && esDivisiblePorDos(x))

We also had plenty to dig into once we got onto the topic of exceptions—which should always be reserved for genuinely exceptional situations rather than used for normal application control flow—though we ran out of time before we could explore it as thoroughly as we would have liked.

During the next slot, I wanted to join a very interesting session proposed by [Germán](http://twitter.com/germandz) about programming robots for a robot battle. Unfortunately, by the time I got to the room it was already packed and I couldn't find space to squeeze in with my laptop, so I gave up—plus, outside I bumped into people I'd been wanting to catch up with, and the hour flew right by (at events like these it's hard not to get caught up chatting with people!).

For the final session, though, I knew for sure I wanted to see a bit of Clojure, so I joined ***"Clojure Koans"***.

![Attendees following the hands-on Clojure Koans randori session around a laptop connected to a projector](/images/blog/wp/2011-01-img_20110108_165603.jpg)

![Participant standing beside the projection screen displaying Clojure Koans equality exercises while others watch](/images/blog/wp/2011-01-img_20110108_165609.jpg)

In this session, armed with far more enthusiasm than experience, we rolled up our sleeves and experimented with the [Clojure Koans](http://skim.la/2010/07/28/clojure-koans-is-awesome/) using a [randori](http://www.weromans.com/grasping_freedom) format. Even though we only had time to work through a handful of them, it was a great first taste of Clojure—coming primarily from object-oriented languages, a first look at Clojure is pretty intimidating, haha.

After the sessions wrapped up, we held a short retrospective where we thanked Jesús for all his effort in putting everything together and proving you don't need massive logistics to run an event like this. Some people wished there had been more hands-on coding, while others valued having the space to talk and debate technical topics; there were also mixed feelings about whether starting so early had been a good or bad idea—but hey, you can't please everyone all the time.

As always, it was a fun and instructive day—how could it be anything else when you're surrounded by people with so much to teach and share? There were newcomers who had never attended an event like this before, which is great news because it means the agile community is growing and more developers care deeply about their craft. The one thing I regretted was the low female turnout: there were only four women there and no new faces—all of us already members of [Agile-Girls](http://www.agile-girls.com/). Clearly, we'll have to keep spreading the word!
