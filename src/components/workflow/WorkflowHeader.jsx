import React from "react";
import { ArrowLeft, Factory } from "lucide-react";
import { Link } from "react-router-dom";

export default function WorkflowHeader() {
  return (
    <header className="space-y-5 md:max-xl:relative md:max-xl:space-y-0">
      <Link to="/Comparison" className="inline-flex items-center gap-2 text-sm text-factory-muted hover:text-factory-ink focus-visible:outline-factory-mint md:max-xl:absolute md:max-xl:right-0 md:max-xl:top-0 md:max-xl:text-xs">
        <ArrowLeft className="h-4 w-4" /> TCO comparison
      </Link>
      <div className="factory-header flex flex-wrap items-end justify-between gap-4 border-b border-factory-border pb-5 md:max-xl:flex-nowrap md:max-xl:gap-3 md:max-xl:pb-2">
        <div>
          <p className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-factory-mint">
            <Factory className="h-4 w-4" /> Print factory
          </p>
          <h1 className="mt-1 font-display text-[2.6rem] font-semibold leading-none sm:text-6xl md:max-xl:text-4xl md:max-xl:leading-none">Workflow Simulator</h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-factory-muted md:max-xl:mt-1 md:max-xl:text-xs md:max-xl:leading-snug">Compare shirt output and labor costs across the same shifts.</p>
        </div>
        <div className="inline-flex shrink-0 items-center gap-2 border border-factory-border bg-factory-surface px-3 py-2 font-mono text-xs font-semibold md:max-xl:px-2 md:max-xl:py-1">
          <span className="text-factory-mint">DTG</span><span className="text-factory-muted">VS</span><span className="text-factory-amber">DTF</span>
        </div>
      </div>
    </header>
  );
}