---
title: PhishGuard
summary: Paste a URL, get a verdict with reasons. XGBoost + SHAP explainability.
role: Creator / ML Engineer
date: 2026-07-15
tags: [Python, XGBoost, SHAP, FastAPI, Docker, Render, Vercel]
url: https://frontend-flame-ten-11.vercel.app/
repo: https://github.com/ShauryaRawat29/phishguard-showcase
featured: false
draft: false
---

## What it is

PhishGuard is a phishing URL detector. You paste a URL and it tells you whether it looks phishing or legitimate — and why. An XGBoost model scores the URL on lexical and structural features, and SHAP values show which signals pushed the verdict.

## How it works

1. **Submit** — paste a URL into the input box.
2. **Score** — the backend extracts features from the URL string (length, subdomain count, suspicious keywords, TLD type, entropy, and more) and runs them through an XGBoost classifier.
3. **Explain** — SHAP values rank which features drove the prediction, shown per-prediction in the UI.
4. **Privacy** — the server never visits the URL it's analyzing. No DNS lookups, no HTTP fetches — purely lexical feature extraction from the string itself.

## Tech

Python · XGBoost · SHAP · FastAPI · Docker · Render + Vercel

## Live

[frontend-flame-ten-11.vercel.app](https://frontend-flame-ten-11.vercel.app/)
