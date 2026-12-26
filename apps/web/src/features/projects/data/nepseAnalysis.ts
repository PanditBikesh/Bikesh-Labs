import nepseImg from "@/assets/images/projects/optimized/Nepse_analysis.jpg";

import type { Project } from "../types/project";

export const nepseAnalysisProject: Project = {
  slug: "nepse-analytics",

  title: "NEPSE Analytics",

  category: "Data Analytics & Time-Series Forecasting",

  image: nepseImg,

  status: "Academic Prototype",

  year: "2026",

  featured: false,

  github: "",

  demo: "",

  description:
    "An R and Shiny dashboard for exploring historical Nepal Stock Exchange equities, auditing return data quality, and evaluating ARIMA forecasting models against naive benchmarks.",

  overview:
    "NEPSE Analytics is a statistical analysis and forecasting dashboard built with R and Shiny. It explores historical data for three Nepal Stock Exchange equities — AHPC, API, and BBC — covering January 2021 to September 2026. The project combines an offline data-processing pipeline with an interactive dashboard for historical price analysis, return statistics, data-quality auditing, forecasting evaluation, and CSV exports. Its forecasting experiments use chronological rolling one-day-ahead evaluation to compare ARIMA approaches against a naive random-walk baseline for AHPC.",

  problem:
    "Historical stock-market datasets can contain inconsistencies that distort return calculations, volatility analysis, and forecasting results. Forecasting experiments can also produce misleading conclusions when they lack chronological testing and comparisons against simple baseline models. This project addresses these issues through return-integrity auditing, historical data exploration, and baseline-based time-series evaluation using historical NEPSE equity data.",

  solution:
    "The project implements an offline R analytics pipeline that processes historical OHLCV CSV datasets, calculates close-to-close returns, compares computed returns against source-provided percentage changes, and generates descriptive statistics and forecasting outputs. A Shiny dashboard presents historical market information, company and date filtering, forecasting evaluation metrics, error visualizations, future AHPC projections, and downloadable CSV reports. The forecasting experiments transparently compare classical ARIMA approaches with a naive baseline rather than assuming that complex models perform better.",

  architecture:
    "The system follows a two-stage architecture. Offline R scripts perform data auditing, exploratory analysis, chronological dataset preparation, forecasting experiments, and output generation. A separate R Shiny application loads the resulting datasets and precomputed forecasting outputs to provide interactive historical exploration, evaluation visualizations, and CSV downloads. Forecast estimation is performed outside the dashboard rather than on every UI interaction.",

  architectureBlocks: [
    {
      title: "Historical Data Layer",
      description:
        "Static CSV datasets containing historical OHLCV records for AHPC, API, and BBC, alongside additional unused market datasets.",
    },
    {
      title: "Offline Analytics Pipeline",
      description:
        "R scripts for return-integrity auditing, exploratory data analysis, chronological train/test preparation, statistical baselines, and ARIMA forecasting experiments.",
    },
    {
      title: "Forecasting & Evaluation",
      description:
        "Rolling one-day-ahead naive, fixed-order ARIMA, and Auto-ARIMA comparisons using a chronological 268-observation AHPC test set.",
    },
    {
      title: "Interactive Dashboard",
      description:
        "R Shiny interface for historical market exploration, forecasting diagnostics, future forecast visualization, and CSV exports.",
    },
  ],

  technologies: [
    "R",
    "Shiny",
    "forecast",
    "dplyr",
    "Base R",
    "HTML",
    "CSS",
    "CSV Data Processing",
    "Time-Series Analysis",
    "ARIMA",
    "Statistical Forecast Evaluation",
  ],

  features: [
    "Historical price analysis for AHPC, API, and BBC",
    "Interactive stock selection and date-range filtering",
    "Daily return calculation and volatility statistics",
    "Return-integrity auditing against source-provided percentage changes",
    "Chronological 80/20 train/test split for AHPC forecasting",
    "Rolling one-day-ahead naive and ARIMA model evaluation",
    "Forecast comparison using ME, MAE, RMSE, and MAPE",
    "Forecast error diagnostics and model comparison visualizations",
    "AHPC future projections with 80% and 95% prediction intervals",
    "CSV exports for historical data, evaluation results, and forecasts",
  ],

  challenges: [
    "Identifying inconsistencies in third-party historical price data by comparing calculated close-to-close returns against source-provided percentage changes.",
    "Preventing temporal look-ahead leakage through chronological train/test separation and expanding rolling-origin forecast evaluation.",
    "Evaluating statistical forecasting models fairly against a naive random-walk baseline instead of relying only on model fit or in-sample performance.",
    "Separating computationally intensive forecasting experiments from the Shiny dashboard to keep interactive exploration responsive.",
    "Communicating forecast uncertainty and dataset limitations without presenting historical projections as reliable trading signals.",
  ],

  future: [
    "Improve reproducibility with relative project paths, dependency management using renv, complete documentation, and a reproducible pipeline runner.",
    "Add automated data-validation, statistical calculation, forecasting, and dashboard tests.",
    "Verify dataset provenance and investigate corporate-action adjustments using official market disclosures.",
    "Extend forecasting evaluation to API and BBC and introduce genuine multi-step out-of-sample testing.",
    "Integrate NEPSE index benchmarking, trading-volume analytics, and additional statistical indicators.",
    "Improve dashboard styling, interactive charting, and data exploration capabilities.",
    "Add residual diagnostics, Diebold-Mariano forecast comparison tests, and more comprehensive model reporting.",
    "Prepare a portable deployment configuration for public hosting.",
  ],

  screenshots: [
    nepseImg,
  ],
};