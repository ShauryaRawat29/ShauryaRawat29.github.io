---
title: QueryDocs
summary: Zero-cost RAG document Q&A — upload PDF/TXT/MD/DOCX and ask grounded questions with source citations.
role: Creator / AI Engineer
date: 2026-08-01
tags: [Python, FastAPI, FAISS, sentence-transformers, Next.js]
repo: https://github.com/ShauryaRawat29/querydocs
url: https://querydocs-rho.vercel.app/
featured: true
draft: false
---

## The problem

"Just ask the PDF" is the standard RAG pitch — but most RAG demos quietly depend on paid LLM APIs and hallucinate answers with no citations. I wanted a document Q&A that answers *grounded* questions with the sources shown, and works even with **zero API keys**.

## How it works

1. **Ingest** — upload a PDF/TXT/MD/DOCX; the backend chunks the document, embeds each chunk with **all-MiniLM-L6-v2**, and stores them in an in-memory FAISS index.
2. **Query** — your question is embedded and matched against the index for semantic retrieval.
3. **Answer** — with no LLM key, the top-matching passages are returned directly (**extractive mode**). Every answer cites the chunks it used, so users can verify instead of trust.

## Key decisions

- **Zero-cost by design.** The default path needs no paid API and no keys — fully functional on Render's free tier + Vercel, $0 bill.
- **Grounded answers, not parroted text.** Answers are extractive passages from your document with citations, not LLM-generated prose. Optional Groq/OpenAI key enables synthesized answers — but context-constrained to retrieved chunks only.
- **Stateless and deployable.** The backend is a single FastAPI app with three endpoints (`/api/health`, `/api/ingest`, `/api/query`), Dockerized for CPU-only torch (no CUDA dependency).
- **Privacy-friendly.** Documents are never sent to a third party unless you explicitly add an LLM key.

## Results

The full ingest → query flow is smoke-tested end-to-end (upload, index, ask, get cited answer), 6 unit tests pass, frontend builds cleanly, and the live deployment is at **querydocs-rho.vercel.app** backed by **querydocs-api.onrender.com**.

## What I learned

RAG's hard part isn't the model — it's **the retrieval pipeline and honest evaluation**. Designing a system that degrades gracefully (extractive when there's no budget for an LLM) forced me to think about costs and failure modes up front, not after deployment.