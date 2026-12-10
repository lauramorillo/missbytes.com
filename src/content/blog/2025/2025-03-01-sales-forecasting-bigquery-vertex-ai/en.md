---
title: "Sales Forecasting with BigQuery and Vertex AI"
description: "How we combined Google Cloud BigQuery with Vertex AI AutoML Tabular to forecast monthly orders for a sports company across 4,000+ municipalities without requiring deep ML expertise."
urlSlug: "sales-forecasting-bigquery-vertex-ai"
pubDate: 2025-03-01
lang: "en"
translationKey: "sales-forecasting-bigquery-vertex-ai"
originalLang: "es"
isTranslated: true
source: "medium"
originalUrl: "https://medium.com/@laura.morillovelarde/predicci%C3%B3n-de-ventas-con-bigquery-y-vertex-ai-514213a2d39f"
heroImage: "/images/blog/sales-forecasting-bigquery-vertex-ai/step-1.png"
tags: ["bigquery", "vertex-ai", "machine-learning", "predictions", "google-cloud"]
---

Accurate sales forecasting is crucial for any business: anticipating demand helps optimize inventory, plan effective marketing campaigns, and manage resources efficiently. That’s why we wanted to put Google Cloud’s capabilities to the test during `#VertexAISprint` and see how far we could go without needing deep prior expertise in artificial intelligence.

In this article, we walk through how we used Google Cloud Platform (GCP) — combining the analytical power of **BigQuery** with the simplicity of **Vertex AI** — to forecast monthly order volumes for a sports company over the coming year.

## 1. Data Storage and Preparation

The foundation of any successful machine learning model lies in the quality of the data we feed into it.

For this project, I collaborated with [Univolution](https://www.univolution.com/), a company specializing in geolocated data processing and business expansion modeling.

Starting from a database of over **one million customers** and more than **three million sales** spanning nearly five years, we ran a data normalization pipeline based on Univolution’s technology to consolidate everything into a single BigQuery dataset containing:

- Historical monthly sales figures.
- New and total customer counts for every municipality where the company operates.
- Relevant demographic and local sports indicators per municipality to help capture growth potential (population size, local football clubs competing in first or second division, etc.).

For time-series forecasting, the dataset must include a `date` or `timestamp` column. We chose a monthly aggregation grain and set `mes_date` to the 1st day of each corresponding month.

## 2. Exporting Data from BigQuery to a Vertex AI Dataset

Once the data is clean and structured in BigQuery, the next step is creating a dataset in Vertex AI under the [Datasets section](https://console.cloud.google.com/vertex-ai/datasets).

![Creating a dataset in Vertex AI](/images/blog/sales-forecasting-bigquery-vertex-ai/step-1.png)
*Creating the dataset in Vertex AI*

Vertex AI supports image, tabular, text, and video datasets. Here we selected a tabular dataset and kept everything in the `europe-west1` (Belgium) region so all data stayed within the European Union (even though the dataset was fully anonymized).

With tabular data, you can train regression, classification, or **time-series forecasting** models — forecasting being the goal of our proof of concept.

Once created, we connected the dataset directly to our BigQuery table (CSV uploads from local storage or Cloud Storage are also supported).

![Importing data from BigQuery into our Vertex AI dataset](/images/blog/sales-forecasting-bigquery-vertex-ai/step-2.png)
*Connecting our BigQuery table to the dataset*

## 3. Training an AutoML Model on Tabular Data

Vertex AI **AutoML Tabular** streamlines machine learning by automating algorithm selection, hyperparameter tuning, and feature engineering.

To launch training, we navigated to the [Training pipelines section](https://console.cloud.google.com/vertex-ai/training/training-pipelines) in the same region, selected our dataset, and chose the forecasting training method.

![Selecting the training method in Vertex AI](/images/blog/sales-forecasting-bigquery-vertex-ai/step-3.png)
*Selecting the training method*

Next, we configured the core model parameters: the **target column** (the future value to predict), the **time-series identifier column**, and the **timestamp column**. One genuinely helpful touch for non-ML specialists is that for less intuitive settings — such as the context/history window — Google links directly to clear guidance on how to pick appropriate values.

![Configuring model details for time-series forecasting](/images/blog/sales-forecasting-bigquery-vertex-ai/step-4.png)
*Configuring the forecasting model details*

We then selected which feature columns to include, specifying for each column whether its value will be known at prediction time and whether it behaves as a static **attribute** across the series or a time-varying **covariate**.

![Column modeling and covariate options in Vertex AI](/images/blog/sales-forecasting-bigquery-vertex-ai/step-5.jpg)
*Configuring feature types and availability*

Finally, we set the compute budget for training:

![Selecting compute budget hours and estimated cost](/images/blog/sales-forecasting-bigquery-vertex-ai/step-6.png)
*Selecting compute hours and associated cost*

Since our dataset contained roughly **150,000 rows** across more than **4,000 municipalities**, we chose the maximum recommended budget for datasets between 100,000 and 1,000,000 rows: **6 node hours**.

## 4. Model Evaluation and Deployment Options

Once training finishes, Vertex AI reports evaluation metrics including Root Mean Squared Error (**RMSE**), Mean Absolute Error (**MAE**), and **$R^2$**. If accuracy looks solid, you have two main ways to serve predictions:

1. **Deploy to an endpoint:** Ideal when you need real-time online predictions via REST API, with built-in controls for machine types and traffic splitting across model versions.

![Deploying a Vertex AI model to an online endpoint](/images/blog/sales-forecasting-bigquery-vertex-ai/step-7.png)
*Deploying the model to an endpoint*

2. **Batch predictions:** Ideal when real-time latency isn’t needed — you submit a [batch prediction job](https://console.cloud.google.com/vertex-ai/batch-predictions) in the background against an input table and get an email notification once all predictions are written out.

![Submitting a batch prediction job in Vertex AI](/images/blog/sales-forecasting-bigquery-vertex-ai/step-8.png)
*Running batch predictions*

## 5. Forecasting the Next Year

Because our goal was generating monthly projections for market planning, we used **batch predictions** backed by a BigQuery input table populated with the known evaluation-time features and target dates set to the 1st of each forecast month.

Each batch run evaluated around 5,000 municipality rows and took roughly 30 minutes to complete, producing ready-to-query projections in BigQuery to guide local marketing campaigns.

![Forecast output results per municipality](/images/blog/sales-forecasting-bigquery-vertex-ai/step-9.png)

## Pricing Breakdown

Training represents the bulk of the cost. According to Google’s public [Vertex AI forecasting pricing](https://cloud.google.com/vertex-ai/pricing#forecast), training runs at **\$21.25 per hour** — so our 6-hour training run came out to **\$127.50**.

Batch predictions, by contrast, are remarkably inexpensive, ranging from **\$0.02 to \$0.20 per 1,000 data points**. Since each monthly batch scored roughly 5,000 points (one per municipality), generating a full month’s forecast stayed **under \$1**.

## Conclusion

Modern cloud tooling keeps lowering the barrier to applying machine learning to real business decisions. By pairing **BigQuery** with **Vertex AI**, teams can build actionable demand forecasts without needing a dedicated AI research group — and at a very predictable cost.

*(Special thanks to Google for providing cloud credits to build this proof of concept as part of `#VertexAISprint`!)*

Above all, the takeaway remains unchanged: **data quality is everything** — investing upfront in cleaning, normalizing, and structuring your data makes all the difference.
