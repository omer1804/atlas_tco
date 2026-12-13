import React from "react";
import { ArrowLeft, Factory } from "lucide-react";
import { Link } from "react-router-dom";

export default function WorkflowHeader() {
  return (
    <header className="space-y-5">
      <Link to="/Comparison" className="inline-flex items-center gap-2 text-sm text-factory-muted hover:text-factory-ink focus-visible:outline-factory-mint">
        <ArrowLeft className="h-4 w-4" /> TCO comparison
      </Link>
      <div className="factory-header flex flex-wrap items-end justify-between gap-4 border-b border-factory-border pb-5">
        <div>
          <p className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-factory-mint">
            <Factory className="h-4 w-4" /> Print factory
          </p>
          <h1 className="mt-1 font-display text-[2.6rem] font-semibold leading-none sm:text-6xl">Workflow Simulator</h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-factory-muted">Configure stations and operators, then compare how many shirts each workflow finishes across the same shifts.</p>
        </div>
        <div className="inline-flex items-center gap-2 border border-factory-border bg-factory-surface px-3 py-2 font-mono text-xs font-semibold">
          <span className="text-factory-mint">DTG</span><span className="text-factory-muted">VS</span><span className="text-factory-amber">DTF</span>
        </div>
      </div>
    </header>
  );
}