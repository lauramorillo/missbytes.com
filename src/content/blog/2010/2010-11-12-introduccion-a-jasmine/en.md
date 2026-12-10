---
title: "Introduction to Jasmine"
description: "Ever since we started getting into the XP world, we've tried to always keep testing front and center. The code we write is mainly Java, and we've been..."
urlSlug: "introduction-to-jasmine"
pubDate: 2010-11-12
lang: "en"
translationKey: "wp-introduccion-a-jasmine"
originalLang: "es"
isTranslated: true
source: "wordpress"
originalUrl: "https://blog.missbytes.com/?p=21"
heroImage: "/images/blog/wp/2010-11-runnerconfallo.jpg"
tags: ["code"]
---

Ever since we started getting into the XP world, we've tried to always keep testing front and center. The code we write is mainly Java, and we've been trying, with varying degrees of success, to make sure no code goes without its test—preferably written first.

However, on my team we've been focusing quite a bit on developing web applications, and I realized that we didn't treat JavaScript code with the same "respect" as Java code—we hadn't even considered writing tests for that part! In our defense, it must be said that the JavaScript code written up to that point was fairly simple, didn't carry much complex logic, and relied mainly on [jQuery](http://jquery.com/) components.

<!--more-->The thing is, I wasn't going to rest easy until I looked into JavaScript testing.

I was about to start tinkering a bit with [QUnit](http://docs.jquery.com/Qunit) when, at a code retreat, Xavi Gost ([@XaV1uzz](http://twitter.com/#!/xav1uzz)) told me that Enrique Comba ([@ecomba](http://twitter.com/#!/ecomba)) had recommended using [Jasmine](http://pivotal.github.com/jasmine/)—so with recommendations like those, it was definitely worth checking out!

Jasmine is a BDD-style framework for testing JavaScript code. And since you learn by doing, there's nothing better than starting with a simple example to see how it works.

Since I usually work with [Maven](http://maven.apache.org/), I did a search to see if I could find anything that would make an initial integration easier, and I found the best possible thing: an archetype with usage examples!

You can find the documentation for the Maven plugin and the archetype at [https://github.com/searls/jasmine-maven-plugin](https://github.com/searls/jasmine-maven-plugin).

To get started, we need to create a project from the archetype. The plugin page explains how to create a project from the command line, though I'm going to do it using NetBeans.

To create it, we go to the *File->New Project* menu, select *Maven->Maven Project*, and choose to add a new archetype with the following details:

Group Id:`searls`

Artifact Id:`jasmine-archetype`

Version:`1.0.1-SNAPSHOT`

Repository: http://searls-maven-repository.googlecode.com/svn/trunk/snapshots

The generated `pom.xml` is fairly straightforward to understand, as it simply adds the required repositories, the `maven-war-plugin` to generate the WAR containing all the files, and the Jasmine plugin configuration. An explanation of the preconfigured goals can be found on the [plugin page](https://github.com/searls/jasmine-maven-plugin).

Under the *Other Sources* folder, there is a *javascript* folder. Inside this folder is where we will place all the JavaScript files we use and want to test. If we wanted to use libraries like jQuery, we would also place their files under this folder; the folder hierarchy you create doesn't matter, since all JavaScript files found inside them will be loaded.

Under the *Other Test Sources* folder, there is another *javascript* folder where we will put the JavaScript files containing the specifications (specs) and tests for our code.

The archetype generates a few files that can serve as examples, though I prefer practicing with a kata, and for this occasion I've chosen the [String Calculator](http://osherove.com/tdd-kata-1/).

The first requirement is to create an `add` method that takes a string with zero, one, or two comma-separated numbers and returns `'0'` if there are no numbers, the number itself if only one is passed, and their sum if two comma-separated numbers are passed.

Let's take the simplest part of the requirement: returning `'0'` when given an empty string.

To begin, we create a JavaScript file for the specs in the folder mentioned earlier. In it, we create a suite to group the tests related to our StringCalculator. We do this using the *describe()* function:

> describe('string_calculator',function() {
> //Aquí añadimos las especificaciones
> })

Next, we write our first requirement. For this we use the *it()* function, which receives a string describing the required behavior and the function to execute.

> it('devuelve 0 cuando recibe una cadena vacía',function(){
> var resultado = Add('');
> //Aquí van las comprobaciones de los resultados esperados
> });

To verify the expected behavior, we use the `expect()` function followed by one of the matchers listed on the [documentation page.](http://pivotal.github.com/jasmine/matchers.html) That gives us the following test for this specification:

> describe('string_calculator',function() {
> it('devuelve 0 cuando recibe una cadena vacía',function(){
> expect(Add('')).toBe(0);
> });
> })

Here we're stating that we expect the result of `Add('')` to be `'0'`. If we now run *test* on the project, we'll see a build failure in the output indicating that there are failures in the Jasmine specs. Reading the output, we can see the exact error:

it devuelve 0 cuando recibe una cadena vacía <<< FAILURE!
* ReferenceError: "Add" is not defined.

We can also view the output generated in the file *target/jasmine/ManualSpecRunner.html.*

*![Jasmine test runner in red showing one spec failure with ReferenceError because Add is not defined](/images/blog/wp/2010-11-runnerconfallo.jpg)*

Since we haven't defined the `Add` method yet, it can't find it. So let's create a JavaScript file in *Other Sources/Javascript* with that method. In it, we define the function `Add(cadenaASumar)`, leave it empty for now, and run the tests again. If we refresh *ManualSpecRunner.html*, we see that the error has changed and now tells us that the expected result wasn't obtained.

![Jasmine test runner in red showing the failure Expected undefined to be 0 for the string_calculator spec](/images/blog/wp/2010-11-runnerconfallo2.jpg)

The simplest way to make the test pass is to have the method always return `'0'`, leaving the code like this:

> function Add(cadenaASumar) {
> return 0;
> }

And to check that it works, we don't even need to run the test command again—simply refreshing *ManualSpecRunner.html* is enough, because since we only modified existing JavaScript files, all changes are picked up automatically, and at last we see a nice green result!

![Jasmine test runner in green confirming one spec passing with zero failures](/images/blog/wp/2010-11-runnersinfallo.jpg)

I think that gives a solid introduction to Jasmine, so as homework I'll leave it to you to try continuing the kata.

In a future post, I'll try to share a solution to the kata.

Cheers everyone, and happy practicing!
