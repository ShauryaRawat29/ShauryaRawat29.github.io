---
title: QueryDocs
summary: Upload a PDF, TXT, Markdown, or DOCX and ask questions about it. Answers cite the passages they came from.
role: Creator / AI Engineer
date: 2026-08-01
tags: [Python, FastAPI, FAISS, sentence-transformers, Next.js]
repo: https://github.com/ShauryaRawat29/querydocs
url: https://querydocs-rho.vercel.app/
featured: true
draft: false
---

## What it is

QueryDocs is a document Q&A app. You upload a PDF, TXT, Markdown, or DOCX file, then ask questions about it. The answers come with the passages they were pulled from, so you can verify instead of trust. It works with zero API keys — no paid LLM needed.

## How it works

1. **Upload** — pick a PDF, TXT, MD, or DOCX file and give it a title.
2. **Ingest** — the backend chunks the document, embeds each chunk with `all-MiniLM-L6-v2`, and stores them in a FAISS index.
3. **Ask** — your question is embedded and matched against the index for semantic retrieval.
4. **Answer** — with no LLM key, the top-matching passages are returned directly (extractive mode). Every answer cites the chunks it used.

## Why I built it

Most "ask your PDF" demos quietly depend on paid LLM APIs and hallucinate answers with no citations. I wanted something that answers grounded questions with sources shown, and works even with zero API keys.

## Tech

Python · FastAPI · sentence-transformers · FAISS · Next.js · Docker

## Live

[querydocs-rho.vercel.app](https://querydocs-rho.vercel.app/) — backed by [querydocs-api.onrender.com](https://querydocs-api.onrender.com)

![QueryDocs live interface](/images/querydocs/querydocs-viewport.png)
