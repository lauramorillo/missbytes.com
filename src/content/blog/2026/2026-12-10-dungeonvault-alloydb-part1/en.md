---
title: "DungeonVault: Scaling Your D&D Sessions with AlloyDB Express"
description: "How I built a Dungeons & Dragons tabletop companion and live telemetry console on Cloud Run and AlloyDB Express (PostgreSQL 18): true scale-to-zero setup, stress tests up to 5,400 writes/s, and what to watch out for when upgrading to AlloyDB Standard."
urlSlug: "dungeonvault-scaling-dnd-sessions-alloydb-express"
pubDate: 2026-12-10
lang: "en"
translationKey: "dungeonvault-alloydb-part1"
originalLang: "es"
isTranslated: true
source: "missbytes"
heroImage: "/images/blog/dungeonvault-alloydb-part1/01-gemini-monster-portrait.png"
tags: ["postgresql", "database", "devops", "google-cloud", "alloydb", "cloud-run", "terraform", "nodejs"]
---

Today I'm kicking off a multi-part series where we're going to "play" some Dungeons & Dragons!

Most intermittent workloads spend over 90% of the week doing nothing. A tool built to run tabletop RPG campaigns that meet on Saturday nights sits idle the rest of the week. You see the same pattern in staging environments that sleep through the weekend, or internal B2B SaaS tools that empty out after 6 p.m. And on indie side projects, hours can go by without a single new signup.
Choosing a database for that traffic pattern used to force a hard call on day one. You could pay $250+/month upfront to keep a high-availability PostgreSQL cluster running 24/7 even when nobody was touching your app, or start on a "toy" database and gamble on a rushed migration right in the middle of your first real traffic spike.

I vibe-coded **DungeonVault**, a companion app for Dungeons & Dragons players during their tabletop sessions. Built with Cloud Run and Node.js, it uses AlloyDB as its database so I could test how it behaves in both scenarios: spending $0 when nobody is using it, and scaling up to handle simultaneous combat spikes. I seeded the system using **Dungeons & Dragons 5e SRD 5.1 (`CC-BY-4.0`)** content.

I also built a separate monitoring console to visualize wake-up latency, writes per second, and `p50`/`p95`/`p99` percentiles, trigger stress tests, audit AI queries, and manage and monitor replication, all of which we will put to the test across the posts in this series.

<img
  src="/images/blog/dungeonvault-alloydb-part1/01-gemini-monster-portrait.png"
  alt="DungeonVault interface showing a live dragon portrait generated with Gemini"
  width="2880"
  height="1920"
  loading="lazy"
  decoding="async"
/>

## Creating AlloyDB Express with `gcloud` and Terraform

In line with everything I build, I wanted the whole environment managed as IaC so I could tear it down and spin it back up cleanly whenever I needed, relying on Google's official modules (`GoogleCloudPlatform/alloy-db/google`, `cloud-run/google//modules/v2`, and `terraform-google-modules/network/google`). Even though version `9.0.2` of the official AlloyDB module already lets you pick `POSTGRES_18`, neither the module nor the `hashicorp/google-beta` provider supports AlloyDB Express yet while it is in Preview.

Thankfully, with the latest Google Cloud SDK (`gcloud 594+`), we can create an AlloyDB Express cluster from the command line in just two commands, including the database flags we will need for several features later in the series:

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

Since I refuse to create or delete anything by hand doing "clickops", I wired those commands into the official `terraform-google-modules/gcloud/google` module ([`terraform/alloydb.tf`](https://github.com/lauramorillo/dungeon-vault/blob/main/terraform/alloydb.tf)) and set up an internal **Private Service Connect (PSC)** endpoint on private IP `10.20.0.2` inside `dungeonvault-vpc`. That leaves both the Express cluster and the primary instance ready.

The big draw of Express is that after 15 minutes with no incoming calls, compute pauses automatically so you pay nothing. On top of that, during the first year the free tier includes 50 compute units and 2 GB of storage every month. To put those numbers into perspective: if you only used the app for weekend sessions, the free tier would cover games lasting up to 11 hours every weekend, and for sporadic queries you could run up to 200 a month as long as you let it go back to sleep in between (around 6 or 7 a day). If you need more storage, the disk grows automatically up to a 20 GB ceiling, though you do pay for that extra storage.

## Watch your database connection settings

After deploying both apps to **Cloud Run**, I caught a couple of issues in the deployed code that completely ruined Express's cost-saving pause behavior. Whenever the app was open in a browser, the frontend polled `/api/status` every 4 seconds, and the `/health` check endpoint ran a `SELECT 1` to verify database connectivity, forcing PostgreSQL to stay awake even when no user was actually doing anything.

To fix it, I switched both the game app and the ops monitor over to **Server-Sent Events (SSE)** designed to stop querying PostgreSQL altogether as soon as no browser tabs are connected (`sseClients.size === 0`), and set `idleTimeoutMillis: 30_000` on `pg.Pool` ([`shared/src/db.ts`](https://github.com/lauramorillo/dungeon-vault/blob/main/shared/src/db.ts)) so idle connections are released after thirty seconds.

That fixed database spend, though at the expense of higher Cloud Run usage: if someone left a browser tab open in the background without touching the app, that SSE stream stayed open on the server and kept the container from ever scaling down to zero. To avoid that extra cost, I added browser tab-visibility checks together with an inactivity disconnect timer.

<img
  src="/images/blog/dungeonvault-alloydb-part1/01-sse-idle-pause.png"
  alt="SSE connection automatically paused on idle so both Cloud Run and AlloyDB Express can scale to zero"
  width="1920"
  height="1080"
  loading="lazy"
  decoding="async"
/>

Default connection settings can also bite you during a cold database wake-up. When Express is asleep and the first user arrives, waking the instance can take around 20 seconds (or longer if there is pending maintenance to apply). Typical connection timeouts give up after 2 to 5 seconds and throw an error back to the user, so I had to raise `connectionTimeoutMillis` to `25_000`.

## Live D&D 5e session, 30-player concurrency spike, and converting to AlloyDB Standard

Once the whole stack was deployed, we opened **DungeonVault** on the left and **Tab 1 of the Server & AlloyDB Monitor** on the right.

```mermaid
flowchart TD
    Browser["Split View 50/50 (/split)"] -->|"Left: D&D 5e Session"| CR1["Cloud Run: dungeonvault-player"]
    Browser -->|"Right: Telemetry & Load"| CR2["Cloud Run: dungeonvault-ops"]
    CR1 -->|"pg.Pool over PSC (10.20.0.2)"| ADB["AlloyDB (PostgreSQL 18)"]
    CR2 -->|"pg.Pool over PSC (10.20.0.2)"| ADB
    ADB --- E1["Express (1 vCPU · Scale-to-Zero)"]
    E1 -->|"--cpu-count=2"| E2["Express (2 vCPU · Scale-to-Zero)"]
    E2 -->|"--no-enable-express"| S["Standard (2 vCPU · continuous backups)"]
```

<figure class="prose-media">
  <video controls autoplay loop muted playsinline preload="metadata" width="1920" height="1080" poster="/images/blog/dungeonvault-alloydb-part1/01-express-idle-tavern.png" aria-label="Split-screen test running on Cloud Run and AlloyDB Express">
    <source src="/images/blog/dungeonvault-alloydb-part1/01-express-to-ha-demo.mp4" type="video/mp4" />
    <img src="/images/blog/dungeonvault-alloydb-part1/01-express-to-ha-demo.gif" alt="Split-screen test running on Cloud Run and AlloyDB Express" loading="lazy" width="1120" height="630" />
  </video>
</figure>

First we simulated a normal tabletop session: rolling initiative for the party, making a Stealth check with Advantage (`2d20`), casting a _Fireball (`8d6`)_ with Tharivol the wizard, and taking the Adult Red Dragon's counterattack... The 1 vCPU Express instance handles those requests without breaking a sweat (`p50 = 3-6 ms`). Even when simulating **10 concurrent players**, Express holds up nicely and processes bursts of **2,238.8 writes/s** with zero errors at `p50 = 3.16 ms` and `p95 = 12.72 ms`.

Next we simulated a heavier spike: **30 concurrent players firing `500 INSERTs` in parallel** while we kept rolling dice at our game table on the left:

<img
  src="/images/blog/dungeonvault-alloydb-part1/01-express-viral-raid-complete.png"
  alt="Stress test with 30 concurrent players alongside DungeonVault on AlloyDB Express"
  width="1920"
  height="1080"
  loading="lazy"
  decoding="async"
/>

Express completed every transaction with zero errors, although opening all 30 connections cold initially brought down the write rate (~`93.1-100` writes/s). With a single vCPU, the jump in tail latency is immediately visible (`p95 = 2,162.73 ms`, `p99 = 2,167.69 ms`). That spike in `p95` is the practical signal telling us it is time to scale up.

AlloyDB Express lets us scale our instance from 1 vCPU to 2 vCPU with a single command and minimal disruption:

```bash
gcloud beta alloydb instances update dungeonvault-primary \
  --cluster=dungeonvault-cluster \
  --region=europe-west2 \
  --cpu-count=2
```

Once you hit that 2 vCPU cap, scaling the cluster any further requires switching over to AlloyDB Standard. You can run that conversion without altering tables or changing the `10.20.0.2` private IP simply by disabling Express mode on the cluster, though keep in mind that this migration does require downtime (the service becomes unavailable for roughly 20 to 30 minutes) and it is irreversible, so you cannot move that same database back to Express later.

```bash
gcloud beta alloydb clusters update dungeonvault-cluster \
  --region=europe-west2 \
  --no-enable-express
```

Here are the numbers we recorded across all test runs using the exact same `10.20.0.2` IP, without touching `DATABASE_URL` or redeploying Cloud Run, just stepping through the CPU upgrade and the conversion to Standard:

| Metric (`europe-west2`, PostgreSQL 18)             | AlloyDB Express (`1 vCPU`)                                              | AlloyDB Express (`2 vCPU`, scaled _in-place_)         | AlloyDB Standard (`2 vCPU`, converted _in-place_)                 |
| :------------------------------------------------- | :---------------------------------------------------------------------- | :---------------------------------------------------- | :---------------------------------------------------------------- |
| Provisioning / conversion time                     | **4-9 seconds**                                                         | **3m 35s** (`215 s`, ~4 s PG restart)                 | **34m 48s** (`2,088 s`, with **`22m 51s` SQL downtime**)          |
| First request after >50m idle                      | **1,428.29 - 1,473.55 ms** (`Scale-to-Zero` \$0/h)                      | **`Scale-to-Zero` (\$0/h) preserved**                 | Always on (`24.81 ms` ping)                                       |
| 500 writes (`30` threads, warm / cold pool)        | **121 ms** _(5,370 ms opening 30 cold TLS)_ (`0` errors)                | **92 ms** (`0` errors)                                | **93 ms** (`0` errors)                                            |
| Burst throughput (`500` `INSERT`s)                 | **4,132.2 writes/s** _(93.1 writes/s cold)_                             | **5,434.8 writes/s**                                  | **5,376.3 writes/s**                                              |
| `500`-write latency (`p50` / `p95` / `p99`)        | **6.58 / 12.75 / 19.13 ms** _(150.47 / 2,162.73 / 2,167.69 ms cold)_    | **4.94 / 8.88 / 11.20 ms**                            | **4.91 / 10.45 / 15.46 ms**                                       |
| Sustained load: `3,000` writes (`30` threads)      | **1,140 ms** (**2,631.6 writes/s**, `p95: 53.29 ms`)                    | **598 ms** (**5,016.7 writes/s**, `p95: 14.04 ms`)    | **586-645 ms** (**4,651-5,119 writes/s**, `p95: 12.3-15.7 ms`)    |
| High concurrency: `3,000` writes (`60` threads)    | **1,820 ms** (**1,648.4 writes/s**, `p99: 457.18 ms`)                   | **~650 ms** (**~4,600 writes/s**, `2 vCPU` ceiling)   | **660 ms** (**4,545.5 writes/s**, `p99: 58.84 ms`)                |

Comparing the numbers, 2 vCPU Express performs almost identically to 2 vCPU Standard. At least right now, the product caps do not throttle raw database performance; they just restrict enterprise features and prevent scaling beyond 2 vCPU.

## Documented limits and surprises we hit during deployment

In the [official AlloyDB Express overview](https://docs.cloud.google.com/alloydb/docs/express-overview?utm_campaign=deveco_gdemembers&utm_source=deveco), Google already spells out the main constraints of this edition: PostgreSQL 18 only on a single zonal 1 or 2 vCPU machine (4 or 8 GB RAM), no Read Pools or multi-zone high availability, one-way conversion to Standard, `max_connections` fixed at `200`, columnar engine capped at `400 MB` without auto-columnarization, a 20 GB storage ceiling (new writes are blocked if you fill all 20 GB), no backups/PITR/CMEK/SLA, and connectivity solely via Private Service Connect or public DNS rather than VPC peering. Personally, betting on PSC feels like the right call seeing how Google Cloud has been moving its services onto PSC to get rid of the classic headaches around transitive VPC peering.

Beyond those documented limits, deploying the project turned up five practical details worth keeping in mind:

1. **Converting from Express to Standard needs a ~35-minute maintenance window:** As shown above, scaling our instance from `1` to `2 vCPU` _while staying on Express_ took **3m 35s (`215 s`, with a ~4 s SQL micro-restart)**. Running `--no-enable-express` to convert the cluster to AlloyDB Standard took **34m 48s (`2,088 s`)** and dropped SQL connectivity for **22m 51s** during the migration while provisioning _Continuous Backup_ and _Point-in-Time Recovery_.
2. **There is no European Union region yet for GDPR compliance:** The only European region where Express is currently available is `europe-west2`, which is London and therefore outside the EU and EEA. Any organization restricting `constraints/gcp.resourceLocations` to `in:eu-locations` cannot create Express clusters yet.
3. **Pass `--database-flags` right in `instances create`:** If you create the instance without flags and try updating it right after creation, the API returns `HTTP 400: background setup in progress` for roughly two minutes (and enabling `pglogical` later forces a restart). Passing `--database-flags` directly on `gcloud beta alloydb instances create` brought up both `parameterized_views` and `pglogical` on the first try in **2 seconds**.
4. **"Day 2" friction when importing into Terraform:** If you prototype on Express via the CLI and convert it to Standard from the console weeks later, importing it afterward into standard Terraform modules means lining up PSC settings, PostgreSQL 18, and backup blocks very carefully so Terraform does not try to destroy and recreate the cluster.
5. **Local development environment limits:** During development I wanted to run the closest possible local database using AlloyDB Omni Docker containers, only to find out that version 18 is not available on Docker Hub. Image publishing moved away from Docker Hub a while back and now sits behind a sign-up form. I stuck with `17-bookworm` locally to skip that extra step and keep development and testing simple.

In **[Part 2](/en/blog/dungeonvault-protecting-dnd-oracle-alloydb-mcp-toolbox/)** we look at how **AlloyDB Parameterized Secure Views** and **MCP Toolbox** stop _DungeonVault_'s Gemini chat from leaking secret Dungeon Master notes. All the code is up on [GitHub: DungeonVault](https://github.com/lauramorillo/dungeon-vault); if you have any questions or comments, reach out on [Twitter/X](https://twitter.com/laura_morillo) or [LinkedIn](https://www.linkedin.com/in/lauramorillovelarderodriguez/).
