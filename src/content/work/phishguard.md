---
title: PhishGuard
summary: Phishing URL detector with XGBoost, SHAP explainability, and calibrated confidence — under active review for ML correctness.
role: Creator / ML Engineer
date: 2026-07-15
tags: [Python, XGBoost, SHAP, FastAPI, Docker, Render, Vercel]
url: https://frontend-flame-ten-11.vercel.app/
repo: https://github.com/ShauryaRawat29/phishguard-showcase
featured: false
draft: false
---

## The problem

Phishing URLs are getting harder to spot by eye — short redirect chains, brand lookalikes, and homoglyphs slip past users and rule-based filters alike. I wanted a detector that doesn't just give a verdict but explains *why*, so people can trust it.

## How it works

1. **Feature extraction** — every URL is reduced to lexical and structural features computed from the string itself.
2. **Model** — an **XGBoost** classifier scores the URL.
3. **Calibration** — raw model scores are run through **isotonic regression**, so the reported confidence means what it claims.
4. **Explainability** — **SHAP values** rank which features pushed the prediction, shown per-prediction in the UI.

## Key decisions

- **The server never visits the submitted URL.** No DNS lookups, no HTTP fetches — feature extraction is purely lexical. This eliminates the entire SSRF-style attack surface by design.
- **Calibrated confidence, not raw probabilities** — a 92% score actually means 92%, which matters when users act on the verdict.
- **Explainability as a product feature** — SHAP values show which features drove each prediction, not just a black-box verdict.

## Status

Currently deployed at **frontend-flame-ten-11.vercel.app** (frontend) with a Render backend. Under active review: the training data has a degenerate Legitimate class (mostly root HTTPS URLs from a single source) which causes high false-positive rates on reputable domains. Fixing this requires new legitimate-URL datasets, domain-grouped splits, and re-validated metrics — see the PhishGuard research plan.

## What I learned

Building the whole pipeline end-to-end — features, training, a FastAPI backend, and a UI that shows the reasoning — taught me more than any single library. The biggest lesson: **explainability is a product feature**, not a research afterthought. And **data quality beats model architecture** — a degenerate negative class will break any classifier no matter how good the algorithm.