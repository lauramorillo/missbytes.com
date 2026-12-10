---
title: "Training for interviews with AI"
description: "Exploring Google MakerSuite and the PaLM API to generate tailored technical interview questions from a real job description and evaluate candidate answers."
urlSlug: "training-for-interviews-with-ai"
pubDate: 2023-10-15
lang: "en"
translationKey: "training-interviews-ai"
originalLang: "en"
isTranslated: false
source: "medium"
originalUrl: "https://medium.com/@laura.morillovelarde/training-for-interviews-with-ia-f0d5fd3c4d70"
heroImage: "/images/blog/training-interviews-ai/step-1.png"
tags: ["ai", "machine-learning", "makersuite", "interviews", "career"]
---

> **Note:** Please always remember that these tools are experimental and therefore you should carefully review the output obtained in each case. This is a proof of concept exploring emerging generative AI tools and applying them to a real-life need.

This summer I had the opportunity to start playing with a tool from Google, **MakerSuite**, an interface that lets you explore the possibilities of the PaLM API through an approachable workspace.

I’m not an expert in artificial intelligence (my thing is the cloud 😜), but I wanted to build something genuinely useful for people — and it occurred to me to test large language models as a personal coach when preparing for a technical interview process.

Here is the main interface if you haven’t seen it yet:

![MakerSuite main page with options to start working with a text prompt, data prompt, or chat prompt](/images/blog/training-interviews-ai/step-1.png)

## Step 1: Generating tailored technical questions from a job offer

The first step is using the **Text Prompt** feature, feeding it as much context as possible from the job description you want to apply for, and asking it to extract 10 technical interview questions. The more detailed the job offer, the better the questions will reflect what interviewers are likely to ask.

I used a Data Scientist job posting at Seedtag as an example with the prompt:

```text
Provide 10 technical questions that could be used in a technical interview for this job offer: (full job description)
```

![MakerSuite prompt generating 10 technical interview questions from a Data Scientist job description](/images/blog/training-interviews-ai/step-2.png)

The list of questions it returned is already a great starting point for structured practice:

1. What is the difference between supervised and unsupervised learning?
2. What are the main types of machine learning algorithms?
3. How do you evaluate the performance of a machine learning model?
4. What are the challenges of working with big data?
5. How do you deal with missing data in your training data?
6. How do you handle outliers in your training data?
7. How do you prevent overfitting and underfitting in your machine learning models?
8. How do you deploy a machine learning model in production?
9. How do you monitor a machine learning model in production?
10. What are the latest trends in machine learning?

## Step 2: Practicing and evaluating your answers

Now that we have questions to practice, let’s test our answers! Starting with Question 4, I created a second prompt:

```text
Given that a candidate for this job offer: (full job offer description)
during the interview answers the question "What are the challenges of working with big data?"
with this answer: (your full answer).
How would you rate this candidate?
```

Imagine giving a brief answer like *"One of the challenges is that you need a lot of infrastructure to handle it."* Let’s see how that scores against the role:

![Evaluation response showing a score of 3 out of 5 along with concrete suggestions on topics the candidate should expand on](/images/blog/training-interviews-ai/step-3.png)

It immediately highlights why that short answer wouldn’t stand out (scoring 3/5) and breaks down the specific dimensions we could add to make our response much stronger.

## Step 3: Exporting code to automate your interview coach

One of the best parts of MakerSuite is how quickly you can turn interactive prompt experiments into a script or app: just click **Get Code** in the upper-right corner and choose between `cURL`, `JavaScript`, `JSON`, or `Python`.

![Get Code button in MakerSuite](/images/blog/training-interviews-ai/step-4.png)

![Generated code snippet ready to integrate into an application](/images/blog/training-interviews-ai/step-5.png)

From there, automating an interactive mock-interview loop is just a few lines of code away!
