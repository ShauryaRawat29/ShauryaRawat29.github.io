---
title: AI Essay Detector
summary: Evidence-based AI-writing analysis using sentence-level statistical signals scored against human baselines.
role: Creator / ML Engineer
date: 2026-08-10
tags: [Python, FastAPI, Next.js, statistical NLP, ruff, mypy]
repo: https://github.com/ShauryaRawat29/ai-essay-detector
featured: true
draft: false
---

## What it is

Instead of a binary "AI or not" guess, the AI Essay Detector measures sentence-level statistical signals — perplexity, entropy, token probabilities — and compares them against human baselines. Every sentence gets an evidence level: high, medium, low, or uncertain.

## How it works

1. **Split** — the essay is split into sentences.
2. **Extract** — 40 features per sentence: stylometric, syntax, and language-model signals. GPT-2 Medium is used only as a measurement instrument to produce measurable signals (perplexity, entropy, token probability, rank).
3. **Baseline** — each feature is scored as a z-score against human baselines built from a 6K-essay human corpus, bucketed by essay length.
4. **Evidence** — every sentence gets an evidence level based on how far it deviates from baseline. The UI shows the actual values vs. baselines for the top deviating signals.

## Why I built it

Built for the 2026 i12 HR Drive Hackathon. The core stance: an AI-writing detector that gives a binary "AI or not" verdict is both dishonest and useless. This one measures machine-like signals and shows the evidence per sentence — with limitations stated openly.

## Tech

Python · FastAPI · Next.js · statistical NLP · ruff · mypy

## Results

200+ tests, ruff + mypy clean. Every flag is backed by a shown signal.
