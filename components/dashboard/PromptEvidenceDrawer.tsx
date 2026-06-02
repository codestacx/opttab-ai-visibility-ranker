"use client";

import { CheckCircle2, MinusCircle, X, XCircle } from "lucide-react";
import { personas } from "@/data/personas";
import type { Brand, PromptEvidence } from "@/lib/types";

type PromptEvidenceDrawerProps = {
  brand: Brand | null;
  evidence: PromptEvidence[];
  open: boolean;
  onClose: () => void;
};

function getPersonaName(personaId: string) {
  return personas.find((persona) => persona.id === personaId)?.name ?? personaId;
}

function EvidenceStatus({ item }: { item: PromptEvidence }) {
  if (!item.brandMentioned) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-accent-danger/35 bg-accent-danger/10 px-2.5 py-1 text-xs text-accent-danger">
        <XCircle size={13} />
        Not mentioned
      </span>
    );
  }

  if (item.brandRecommended) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-accent-success/35 bg-accent-success/10 px-2.5 py-1 text-xs text-accent-success">
        <CheckCircle2 size={13} />
        Recommended
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-accent-warning/35 bg-accent-warning/10 px-2.5 py-1 text-xs text-accent-warning">
      <MinusCircle size={13} />
      Mentioned
    </span>
  );
}

export function PromptEvidenceDrawer({
  brand,
  evidence,
  open,
  onClose
}: PromptEvidenceDrawerProps) {
  return (
    <div
      aria-hidden={!open}
      className={[
        "fixed inset-0 z-50 transition",
        open ? "pointer-events-auto" : "pointer-events-none"
      ].join(" ")}
    >
      <div
        className={[
          "absolute inset-0 bg-black/50 transition-opacity",
          open ? "opacity-100" : "opacity-0"
        ].join(" ")}
        onClick={onClose}
      />
      <aside
        className={[
          "absolute right-0 top-0 flex h-full w-full max-w-2xl flex-col border-l border-border bg-surface-secondary shadow-panel transition-transform duration-300",
          open ? "translate-x-0" : "translate-x-full"
        ].join(" ")}
      >
        <div className="border-b border-border-subtle p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-xs font-medium uppercase tracking-[0.16em] text-accent-primary">
                Prompt evidence
              </div>
              <h2 className="mt-2 text-2xl font-semibold text-text-primary">
                {brand ? brand.name : "Brand"} visibility proof
              </h2>
              <p className="mt-2 text-sm leading-6 text-text-secondary">
                Exact prompts, model context, mention status, rank position, sentiment, and answer
                excerpts behind the index score.
              </p>
            </div>
            <button
              aria-label="Close evidence drawer"
              className="rounded-lg border border-border bg-surface-tertiary p-2 text-text-secondary transition hover:text-text-primary"
              onClick={onClose}
              type="button"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto p-5">
          {evidence.length === 0 ? (
            <div className="rounded-lg border border-border bg-surface-tertiary p-5 text-sm text-text-secondary">
              No evidence matches the selected filters.
            </div>
          ) : (
            evidence.map((item) => (
              <article className="rounded-lg border border-border bg-surface-tertiary p-4" key={item.id}>
                <div className="flex flex-wrap items-center gap-2">
                  <EvidenceStatus item={item} />
                  <span className="rounded-full border border-border bg-surface-secondary px-2.5 py-1 text-xs uppercase text-text-secondary">
                    {item.aiModel}
                  </span>
                  <span className="rounded-full border border-border bg-surface-secondary px-2.5 py-1 text-xs text-text-secondary">
                    {item.country} / {item.language}
                  </span>
                  <span className="rounded-full border border-border bg-surface-secondary px-2.5 py-1 text-xs text-text-secondary">
                    {item.intent}
                  </span>
                </div>

                <div className="mt-4 text-sm font-medium leading-6 text-text-primary">{item.prompt}</div>

                <div className="mt-4 grid gap-2 text-xs text-text-secondary sm:grid-cols-4">
                  <div>
                    <div className="text-text-tertiary">Persona</div>
                    <div className="mt-1 text-text-primary">{getPersonaName(item.personaId)}</div>
                  </div>
                  <div>
                    <div className="text-text-tertiary">Category</div>
                    <div className="mt-1 text-text-primary">{item.category}</div>
                  </div>
                  <div>
                    <div className="text-text-tertiary">Position</div>
                    <div className="mt-1 text-text-primary">
                      {item.brandPosition ? `#${item.brandPosition}` : "No rank"}
                    </div>
                  </div>
                  <div>
                    <div className="text-text-tertiary">Sentiment</div>
                    <div className="mt-1 capitalize text-text-primary">{item.sentiment}</div>
                  </div>
                </div>

                <blockquote className="mt-4 border-l-2 border-accent-primary/60 pl-3 text-sm leading-6 text-text-secondary">
                  {item.answerExcerpt}
                </blockquote>
              </article>
            ))
          )}
        </div>
      </aside>
    </div>
  );
}
