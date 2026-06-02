import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Brain,
  LineChart,
  ShieldCheck,
} from "lucide-react";

const insights = [
  {
    icon: Brain,
    label: "Prompt Factory",
    value: "Brand-neutral buyer prompts",
    description:
      "Generate structured prompts from industry taxonomy, personas, intents, countries, and languages.",
  },
  {
    icon: BarChart3,
    label: "Visibility Scoring",
    value: "Mentions to metrics",
    description:
      "Convert extracted AI answer signals into mention rate, recommendation rate, position, sentiment, and consensus.",
  },
  {
    icon: ShieldCheck,
    label: "Evidence Layer",
    value: "Auditable proof",
    description:
      "Trace every score back to prompt text, model, answer excerpt, sentiment, position, and context.",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-surface-primary text-text-primary">
      <section className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-5 py-6 sm:px-8 lg:px-10">
        <header className="flex items-center justify-between border-b border-border-subtle pb-5">
          <div>
            <div className="text-sm font-semibold tracking-[0.2em] text-accent-primary">
              Opttab
            </div>
            <div className="mt-1 text-xs text-text-tertiary">
              Industry AI Visibility Index
            </div>
          </div>
          <Link
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface-secondary px-3 py-2 text-sm text-text-secondary transition hover:border-accent-primary/50 hover:text-text-primary"
            href="/index/ecommerce"
          >
            Open dashboard
            <ArrowRight size={15} />
          </Link>
        </header>

        <div className="grid flex-1 items-center gap-10 py-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-accent-primary/30 bg-accent-primary/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.16em] text-accent-primary">
              <LineChart size={14} />
              AI visibility intelligence
            </div>
            <h1 className="mt-6 max-w-4xl text-4xl font-semibold tracking-normal text-text-primary sm:text-5xl lg:text-6xl">
              SEO rank tracking for AI-generated answers.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-text-secondary sm:text-lg">
              Understand whether brands are mentioned, recommended, ignored, or
              beaten when buyers ask ChatGPT, Claude, Gemini, and Perplexity
              about an industry category.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                className="inline-flex items-center gap-2 rounded-lg bg-accent-primary px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#5D60E8]"
                href="/index/ecommerce"
              >
                View ecommerce index
                <ArrowRight size={16} />
              </Link>
              <a
                className="inline-flex items-center rounded-lg border border-border bg-surface-secondary px-4 py-3 text-sm text-text-secondary transition hover:border-accent-primary/50 hover:text-text-primary"
                href="/api/index/ecommerce/overview"
              >
                Inspect mock API
              </a>
            </div>
          </div>

          <aside className="rounded-lg border border-border-subtle bg-surface-secondary p-5 shadow-panel">
            <div className="flex items-center justify-between border-b border-border-subtle pb-4">
              <div>
                <div className="text-xs font-medium uppercase tracking-[0.16em] text-text-tertiary">
                  Ecommerce PoC
                </div>
                <h2 className="mt-2 text-xl font-semibold text-text-primary">
                  Prototype scope
                </h2>
              </div>
              <span className="rounded-full border border-accent-success/35 bg-accent-success/10 px-3 py-1 text-xs text-accent-success">
                Ready
              </span>
            </div>

            <div className="mt-5 grid gap-3">
              {insights.map((insight) => (
                <article
                  className="rounded-lg border border-border bg-surface-tertiary p-4"
                  key={insight.label}
                >
                  <div className="flex gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-accent-primary/30 bg-accent-primary/10 text-accent-primary">
                      <insight.icon size={18} />
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-[0.14em] text-text-tertiary">
                        {insight.label}
                      </div>
                      <div className="mt-1 font-semibold text-text-primary">
                        {insight.value}
                      </div>
                      <p className="mt-2 text-sm leading-6 text-text-secondary">
                        {insight.description}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
