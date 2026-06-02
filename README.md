# Opttab AI Visibility Index - Ecommerce PoC

## Overview

This is a focused prototype of an Industry AI Visibility Index dashboard for the ecommerce industry. It shows how brands appear inside AI-generated answers from tools like ChatGPT, Claude, Gemini, and Perplexity.

The prototype is intentionally built as one polished vertical slice at `/index/ecommerce`: filters, KPI cards, brand leaderboard, category visibility, and a prompt-level evidence drawer.

Note: the public URL is `/index/ecommerce`. Internally, middleware rewrites that URL to an App Router page at `/visibility/ecommerce` to avoid a Next 15 App Router bug with physical route segments named `index`.

## Tech Stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- Recharts
- Lucide React
- Mock API routes and local service layer

## How to Run

Requires Node.js 18.18+ for Next.js 15. The public dashboard route is `/index/ecommerce`.

```bash
npm install
npm run dev
```

Open:

```text
http://localhost:3000/index/ecommerce
```

## Quality Checks

```bash
npm run typecheck
npm run lint
npm test
npm run build
npm audit
```

## Features

- Premium dark-first intelligence dashboard
- Sticky filter bar for country, language, AI model, and date range
- URL-based filters for shareable views, for example `/index/ecommerce?country=NL&language=nl&aiModel=chatgpt&dateRange=7d`
- KPI cards for visibility score, top brand, coverage gap, model consensus, and contested category
- Ecommerce brand leaderboard for Zalando, ASOS, H&M, Zara, and Uniqlo
- Score bars, consistency pills, and 7-day trend sparklines
- Recharts category visibility chart
- Right-side prompt evidence drawer with prompt text, model, country, language, persona, intent, position, sentiment, and answer excerpts
- Typed mock data separated from UI components
- Mock API routes backed by reusable service functions
- Generic answer-extraction prompt contract aligned with `PromptEvidence`
- Deterministic scoring helper for `PromptEvidence[]`
- Unit tests for filter parsing, service-layer transformations, extraction contract, and scoring logic

## Presentation

The final interview walkthrough is documented in:

```text
FINAL_PRESENTATION.md
```

It covers what was built, product interpretation, frontend/data architecture, production extension, trade-offs, next improvements, and examples for Prompt Factory, AI execution, answer extraction, scoring, evidence, and competitor intelligence.

## Mock API Routes

```text
GET /api/index/ecommerce/overview
GET /api/index/ecommerce/brands
GET /api/index/ecommerce/categories
GET /api/index/ecommerce/evidence?brandId=zalando
```

## Assumptions

- Scores are mocked but shaped like production data.
- AI model answers are representative examples, not live model outputs.
- Filters operate against local mock data with lightweight score adjustments.
- The extraction prompt contract is documented and tested, but no real AI extraction call is made.
- The scoring helper demonstrates deterministic scoring from evidence records, while leaderboard scores remain precomputed for the PoC presentation.
- Authentication, billing, team management, and real database integration are out of scope.
- The evidence drawer is treated as the product-critical audit trail behind the score.

## Next Steps

- Connect the service layer to Supabase.
- Add company detail pages and compare mode.
- Add prompt run history and confidence intervals.
- Implement scheduled prompt execution.
- Add multilingual taxonomy support and evidence export.
