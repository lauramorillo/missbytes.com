---
title: "Solving problems with Google Cloud… and zero euros 🏊‍♀️☁️"
description: "How a winter injury led me to build a serverless pool occupancy monitoring system and smart planner for Zaragoza's municipal indoor pools using Cloud Functions, Firestore, Cloud Scheduler, and Terraform — for €0/month."
urlSlug: "solving-problems-google-cloud-zero-euros"
pubDate: 2026-03-31
lang: "en"
translationKey: "google-cloud-zero-euros"
originalLang: "en"
isTranslated: false
source: "medium"
originalUrl: "https://medium.com/@laura.morillovelarde/solving-problems-with-google-cloud-and-zero-euros-%EF%B8%8F-%EF%B8%8F-05c7cf0a7d13"
heroImage: "/images/blog/google-cloud-zero-euros/architecture.png"
tags: ["google-cloud", "cloud-functions", "firestore", "terraform", "free-tier"]
---

This winter I got injured and had to stop my usual workouts — no padel, no running, nothing involving impact. So, like any good *maña*, I checked my options and discovered the **municipal indoor pools**, my best option to stay active.

The problem came fast: **will there be a free lane?** Zaragoza’s indoor pools have limited capacity, and at some times they can be quite crowded. The City Council publishes real-time occupancy data at [piscinaszaragoza.provis.es/aforos/web](https://piscinaszaragoza.provis.es/aforos/web), but the website is… let’s say *functional*. A table with numbers. No history. No trends. No way to plan ahead.

So I did what any reasonable person would do: **build my own pool monitoring system**. And the best part? **It costs exactly €0 per month**. Yes, zero. Free. The *free tier* strikes again.

## The idea: from HTML table to smart dashboard

What I wanted was simple in concept but delightful in execution:

1. **Automatically extract** occupancy data from the municipal pools (scraping).
2. **Store a history** to spot trends over time.
3. **Visualize everything** in a nice dashboard where I could check the best time to go.

The rules of the game? All free tools. All serverless. All deployable with a single command. **Because yes, you can.**

## The architecture: serverless and free

![Infrastructure diagram showing the different pieces: scraper, database, dashboard and everything handled with Terraform](/images/blog/google-cloud-zero-euros/architecture.png)
*Infrastructure diagram showing the different pieces: scraper, database, dashboard and everything handled with Terraform*

This is the skeleton of the system. Let’s go piece by piece:

### 🕷️ The Scraper: a Cloud Function that does web scraping

The heart of the system is a **Python Cloud Function** that every 15 minutes connects to the City Council’s website, parses the HTML table, and extracts each pool’s data: name, maximum capacity, and current occupancy.

An important detail: the scraper isn’t invoked directly. It’s orchestrated by **Cloud Scheduler** with a cron expression of `*/15 7-21 * * *` — meaning every 15 minutes *but only during pool hours* (7:00 AM to 9:00 PM). Why waste invocations at 3 in the morning? Exactly.

> 📎 **Why separate the scraper and the dashboard?** If we scraped on demand every time a user visited, we’d overwhelm the data source and the experience would be painfully slow. By separating them, the dashboard simply *reads* from Firestore: instant load times for the user.

### 🔥 The database: Firestore in native mode

This is where it gets interesting. I needed a database that met three requirements:

- **Flexible**: I didn’t want to define rigid schemas upfront.
- **Free**: it had to fit within the *free tier*.
- **Integrated**: no configuring drivers or managing external connections.

**Cloud Firestore** checks all three with flying colors. On GCP’s free plan you get **20,000 writes and 50,000 reads per day for free**, more than enough for a scraper writing ~300 documents/day (6 pools × 60 executions) and a dashboard with moderate traffic.

Each reading is stored as a flat document with its *timestamp*:

```text
📁 pool_readings/
  └── {auto-id}
       ├── timestamp: 2026-01-15T11:30:00
       ├── name: "CDM Alberto Maestro"
       ├── capacity: 120
       └── current_occupation: 83
```

Is this the perfect structure for massive time series? No. Is it perfect for an MVP that *actually works*? **Absolutely yes.**

### 📊 The Dashboard: Cloud Function served

The dashboard is the visible part of the system: a **second Cloud Function** that reads data from Firestore and renders a web page with interactive charts.

It has three main sections:

- **Real-time occupancy**: Cards with animated progress bars and status badges (Low / Medium / High).
- **Weekly planner**: Line chart with average occupancy by hour and day of the week (last 4 weeks).
- **Day comparison**: All pools compared by occupancy percentage for a specific day.

What I like most is the **trend indicator**: it compares the current occupancy against the historical average for that same hour and day of the week, and tells you whether there are more or fewer people than usual. When you see a **-30% vs usual** in green… *that’s* the signal to grab your swimsuit and go. 🏃‍♀️

> 📎 **About the code:** The entire implementation (scraper, dashboard, templates) was generated using **Antigravity**. The process of developing a complete project with AI as a copilot deserves its own article! 🤖

### 🏗️ Terraform: because infrastructure is versioned or it doesn’t exist

The entire deployment — both Cloud Functions, Cloud Scheduler, Firestore, the Service Accounts with minimal permissions, the required APIs — is defined in **Terraform**. And this isn’t an engineer’s whim: it’s a necessity.

Why? Because with 6 `.tf` files I can:

1. Reproduce the exact environment in another GCP project with a single `terraform apply`.
2. Keep my infrastructure history in Git (infrastructure code reviews!).
3. Destroy and recreate everything without fear.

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

> 📎 **A cool security detail**: the scraper has a Service Account with `roles/datastore.owner` (it needs to read and write), but the dashboard has a separate Service Account with `roles/datastore.viewer` (read-only). Principle of least privilege, even in small projects. Good habits matter.

## The bill: a grand total of €0

Here’s what I use from Google Cloud’s *free tier* each month:

- **Cloud Functions**: ~1,800 invocations/month (scraper) + dashboard visits. *(Free tier limit: 2 million invocations/month)*.
- **Cloud Firestore**: ~9,000 writes/month + dashboard reads. *(Free tier limit: 600,000 writes + 1,500,000 reads/month)*.
- **Cloud Scheduler**: 1 job. *(Free tier limit: 3 free jobs)*.
- **Cloud Storage**: 1 source code ZIP (~a few KB). *(Free tier limit: 5 GB free)*.
- **Networking**: Minimal traffic, all within `europe-west1`. *(Free tier limit: 1 GB egress/month free)*.

**The total: €0.00.** No tricks, no gimmicks. GCP’s *free tier* is extraordinarily generous for this kind of application.

## What I learned (and what I’d do differently)

### ✅ Things that went well

- **The scraper/dashboard separation** was key. Having two independent functions means the dashboard loads in milliseconds because it only reads from Firestore, without depending on scraping.
- **Terraform from day 1**. It saved me hours of clicking around the GCP console and lets me replicate the entire project in another account with a single `terraform apply`.
- **The free tier is more than enough**. For a personal project like this, you don’t need to spend a single cent.

### ⚠️ Things I’d improve

- **Scraping is fragile by nature**. If the City Council changes a CSS class in the table, it breaks.
- **Firestore isn’t ideal for long-term time series**. If the history grew to years, I’d need an aggregation job or migrate the readings to **BigQuery**, which also has a *free tier*… 👀
- **A City Council API** with structured open data would make all of this much more robust and sustainable.

## What’s next?

This project started as a recovery *side project* to avoid showing up at a packed indoor pool and help me plan the best time of the day to swim. But it ended up being a perfect exercise in what you can build with GCP’s free tier:

- **Automated scraping** with Cloud Functions + Cloud Scheduler.
- **NoSQL database** with Firestore.
- **Visual dashboards**.
- **Reproducible infrastructure** with Terraform.
- **AI-generated code** using Antigravity.
- **All for €0/month.**

The code is open source and available on [GitHub (`lauramorillo/zaragoza_pools`)](https://github.com/lauramorillo/zaragoza_pools). If you’re up for building something similar for the pools or sports centers in your city, I’d love to see it! 🏊‍♀️
