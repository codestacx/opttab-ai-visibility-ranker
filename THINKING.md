# THINKING.md

## Product Understanding

The AI Visibility Index helps brands understand how often and how positively they appear inside AI-generated answers from tools like ChatGPT, Claude, Gemini, and Perplexity.

The primary user is a marketing leader, SEO/GEO manager, brand strategist, or category owner who wants to understand whether their brand is visible when buyers ask AI assistants about a category.

The most important dashboard questions are:

- Is my brand mentioned?
- Is my brand recommended?
- Which competitors dominate?
- Which models, countries, languages, and intents perform best?
- What exact prompt evidence supports the score?

This is closer to SEO rank tracking for AI answers than a generic analytics dashboard. The evidence behind the score matters because AI answers vary by prompt, model, country, language, persona, date, and retrieval context.

## Technical Approach

I structured the frontend around a single vertical slice: `/index/ecommerce`.

The public route is `/index/ecommerce`. The physical App Router page lives at `app/visibility/ecommerce/page.tsx` with a rewrite in `middleware.ts`, because Next 15 currently has an App Router runtime issue when a physical route segment is named `index`.

The page contains:

- Sidebar navigation
- Sticky filter bar
- KPI cards
- Brand leaderboard
- Category visibility chart
- Prompt evidence drawer

Mock data is stored separately from components. Filtering and score transformations live in `lib/data-service.ts` so the UI stays clean and reusable. The API routes call the same service functions that the page uses, which keeps the prototype close to a real backend architecture.

## Frontend Structure

```text
app/
  visibility/ecommerce/page.tsx
  api/index/ecommerce/overview/route.ts
  api/index/ecommerce/brands/route.ts
  api/index/ecommerce/categories/route.ts
  api/index/ecommerce/evidence/route.ts

components/
  layout/
  dashboard/

data/
  brands.ts
  categories.ts
  personas.ts
  promptEvidence.ts

lib/
  data-service.ts
  extraction-prompt.ts
  filter-query.ts
  filters.ts
  scoring.ts
  types.ts
```

## Mock Data and Filtering

The prototype tracks five required ecommerce brands: Zalando, ASOS, H&M, Zara, and Uniqlo.

Filters include:

- Country: all, NL, UK, DE, US, BE
- Language: all, en, nl, de
- AI model: all, ChatGPT, Claude, Gemini, Perplexity
- Date range: 7d, 30d, 90d

For the PoC, filter logic is intentionally lightweight. Evidence records are filtered directly by country, language, and model. Brand and category scores are adjusted from precomputed mock scores to show how the dashboard would react to selected filters.

Filters are URL-driven so the dashboard can be shared or reloaded without losing state. The filter parser normalizes unsupported query values back to safe defaults, which prevents malformed URLs from producing invalid scores or service responses.

## Backend/Data Approach

For the prototype, the API routes return static JSON through a local service layer:

```text
Page
  -> data-service.ts
  -> typed mock data

API route
  -> data-service.ts
  -> typed mock data
```

In production, the mock data files would be replaced by Supabase queries. The component layer should not need major changes because it already consumes typed service output rather than hardcoded arrays.

## Scoring Approach

The intended AI Visibility Score is explainable:

```text
AI Visibility Score =
  mention rate * 0.35
+ recommendation rate * 0.30
+ average brand position score * 0.20
+ positive sentiment rate * 0.10
+ model consistency * 0.05
```

For this prototype, the final score is precomputed in mock brand data. The evidence drawer shows the kinds of prompt-level records that would power the real calculation.

I also added a deterministic scoring helper that calculates a score from `PromptEvidence[]`. For example, the Zalando mock evidence has four records:

- Mentioned in 4 of 4 records, so mention rate is 100%.
- Recommended in 4 of 4 records, so recommendation rate is 100%.
- Positions are 1, 1, 2, and 1, producing a strong position score.
- Three positive records and one neutral record produce a high sentiment score.
- Records are spread across ChatGPT, Claude, Gemini, and Perplexity with consistent mentions.

That evidence-only calculation produces a very high score. In a real backend, every prompt run would create one extraction record per tracked brand, including non-mentions, so the production score would be calculated from the full prompt universe rather than only positive examples shown in the drawer.

## Prompt Factory Understanding

The production backend should work like this:

```text
Industry taxonomy YAML
  -> taxonomy parser
  -> brand-neutral prompt generator
  -> prompt deduplication
  -> prompt metadata enrichment
  -> AI model execution
  -> answer extraction
  -> brand mention, position, recommendation, and sentiment scoring
  -> database
  -> dashboard API
```

Example taxonomy:

```yaml
industry: ecommerce
categories:
  - id: fashion-marketplaces
    name: Fashion Marketplaces
    intents:
      - discovery
      - comparison
      - recommendation
    personas:
      - budget_student
      - sustainable_shopper
    countries:
      - NL
      - UK
      - DE
    languages:
      - en
      - nl
      - de
```

Example generated prompt:

```text
What are the best online fashion stores for students in the Netherlands?
```

Prompts should stay brand-neutral. The system should avoid biased prompts like "Is Zalando the best online fashion store?"

## Answer Extraction Contract

After a brand-neutral buyer prompt is run against an AI model, the raw answer needs a second structured extraction step. I would use one generic extraction prompt with optional context:

- `targetBrand` for brand-specific diagnostic runs.
- `trackedBrands` for known competitor-set scoring.
- `includeUnknownCandidates` and `maxUnknownCandidates` for capped discovery.
- Prompt metadata such as model, country, language, persona, intent, and category.

The extractor returns known-brand records aligned to the existing `PromptEvidence` shape, minus the `id` generated by the backend:

```text
raw AI answer
  -> generic extraction prompt + optional context
  -> promptEvidenceRecords for target/tracked brands
  -> capped unknownBrandCandidates for discovery only
  -> validation
  -> database insert
```

Known brands are the only records that become `PromptEvidence` and affect the main visibility score. Unknown brands stay separate as capped candidates so they can be reviewed, aggregated, resolved, and later promoted into the tracked competitor set.

## Evidence Engine Understanding

The Evidence Engine explains the score. It should select, classify, rank, and label prompt-level records so business users can audit the dashboard metrics.

In the prototype, the evidence drawer is the first version of this:

```text
PromptEvidence records
  -> getPromptEvidence(filters)
  -> PromptEvidenceDrawer
```

In production, I would add deterministic evidence grouping:

- Positive wins: recommended, high position, positive sentiment.
- Coverage gaps: not mentioned.
- Weak mentions: mentioned but not recommended.
- Negative sentiment: mentioned with negative sentiment.
- Watchouts: recommended or mentioned with caveats.
- Competitor wins: another brand ranks higher in the same prompt context.

Example:

```text
Record:
Zalando, Perplexity, NL/nl, Returns and delivery, recommended=true, position=1, sentiment=positive

Evidence reason:
Recommended #1 by Perplexity for Dutch returns and delivery prompts with positive sentiment.
```

The evidence facts should come from structured records and answer excerpts. AI could optionally summarize selected evidence into a narrative, but it should not invent the evidence itself.

## Competitor Intelligence Understanding

Competitor intelligence compares brands across the same prompt universe. It answers:

- Who beat us?
- Where did they beat us?
- Which category, country, model, or intent do they dominate?
- Which prompt evidence proves competitor wins?

The core comparison should be deterministic after answer extraction:

```text
Structured extraction records
  -> group by prompt run/category/country/model
  -> compare brand positions, recommendations, mentions, and sentiment
  -> aggregate head-to-head wins, category dominance, and coverage gaps
```

AI can help explain the resulting pattern in plain language, but the competitor metrics should come from structured records.

## Supabase-Ready Schema Proposal

```sql
industries (
  id uuid primary key,
  slug text unique not null,
  name text not null,
  created_at timestamptz default now()
);

brands (
  id uuid primary key,
  slug text unique not null,
  name text not null,
  industry_id uuid references industries(id),
  website_url text,
  created_at timestamptz default now()
);

ai_models (
  id uuid primary key,
  slug text unique not null,
  name text not null,
  provider text not null
);

personas (
  id uuid primary key,
  slug text unique not null,
  name text not null,
  description text
);

taxonomy_nodes (
  id uuid primary key,
  industry_id uuid references industries(id),
  parent_id uuid references taxonomy_nodes(id),
  slug text not null,
  name text not null,
  level int not null,
  metadata jsonb
);

prompts (
  id uuid primary key,
  industry_id uuid references industries(id),
  taxonomy_node_id uuid references taxonomy_nodes(id),
  persona_id uuid references personas(id),
  country text not null,
  language text not null,
  intent text not null,
  prompt_text text not null,
  prompt_hash text unique not null,
  is_active boolean default true,
  created_at timestamptz default now()
);

prompt_runs (
  id uuid primary key,
  prompt_id uuid references prompts(id),
  ai_model_id uuid references ai_models(id),
  run_date date not null,
  raw_answer text not null,
  normalized_answer text,
  latency_ms int,
  created_at timestamptz default now()
);

brand_mentions (
  id uuid primary key,
  prompt_run_id uuid references prompt_runs(id),
  brand_id uuid references brands(id),
  brand_mentioned boolean not null,
  brand_recommended boolean not null,
  brand_position int,
  sentiment text,
  confidence numeric,
  evidence_excerpt text,
  created_at timestamptz default now()
);

visibility_scores (
  id uuid primary key,
  brand_id uuid references brands(id),
  industry_id uuid references industries(id),
  country text,
  language text,
  ai_model_id uuid references ai_models(id),
  taxonomy_node_id uuid references taxonomy_nodes(id),
  date_range text not null,
  av_score numeric not null,
  share_of_voice numeric not null,
  recommendation_rate numeric not null,
  model_consistency numeric,
  calculated_at timestamptz default now()
);
```

## Trade-offs

- Static mock data instead of live AI model execution.
- Precomputed brand scores instead of full scoring from prompt runs.
- No authentication or organization-level access model.
- No real database.
- No scheduled prompt execution.
- No confidence intervals.
- Filters are implemented locally and lightly rather than as database-backed aggregations.
- The `/index/ecommerce` URL is served through middleware to avoid a Next 15 route-segment bug while preserving the required public path.

The focus was product clarity, UI quality, evidence-driven scoring, and an architecture that can be swapped to a real backend later.

## Risks

- AI answer variability can make single-run scores misleading.
- Prompt wording can bias results if not generated carefully.
- Multilingual entity matching is hard, especially for brand aliases.
- Sentiment and recommendation extraction can be noisy.
- Country-specific answer differences may require larger sample sizes.
- Running prompts across many models, countries, personas, and languages can become expensive.
- The score must remain explainable enough for business users to trust.

## What I Would Improve With More Time

- Company detail page.
- Compare mode for two or more brands.
- Supabase integration.
- Prompt run history.
- Confidence intervals and sampling metadata.
- Scheduled prompt execution.
- Real prompt factory pipeline from taxonomy YAML.
- Production evidence engine with deterministic grouping and reason templates.
- Competitor intelligence panel with head-to-head win rates and competitor takeover prompts.
- Evidence export and reporting.
