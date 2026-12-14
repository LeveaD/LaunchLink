import { useState } from 'react';
import { Layers, Cpu, Terminal } from 'lucide-react';

const tiers = [
  {
    id: 'operations',
    code: '01 // OPERATIONS',
    title: 'Business Operations',
    detail: 'Floor logs, spreadsheets, order handoffs, and real bottlenecks.',
    icon: Layers,
    accent: 'border-brand-primary/60 bg-brand-primary/10 text-brand-primary-light',
  },
  {
    id: 'architecture',
    code: '02 // ARCHITECTURE',
    title: 'System Architecture',
    detail: 'Clean data schemas, unified workflows, and API boundaries.',
    icon: Cpu,
    accent: 'border-brand-cyan/60 bg-brand-cyan/10 text-brand-cyan',
  },
  {
    id: 'software',
    code: '03 // EXECUTION',
    title: 'Working Software',
    detail: 'Focused web applications and B2B SaaS engineered to fit.',
    icon: Terminal,
    accent: 'border-emerald-400/50 bg-emerald-500/10 text-emerald-300',
  },
];

export function HeroTopologyPanel() {
  const [activeTier, setActiveTier] = useState(0);

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-dark-card/85 shadow-[0_24px_64px_-20px_rgba(0,0,0,0.8)] backdrop-blur-md">
      {/* Subtle 28px blueprint grid echoing WebGLRevealCardGrid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-blueprint-dark opacity-90"
      />
      {/* Top ambient highlight hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-cyan/50 to-transparent"
      />

      {/* Console Header */}
      <div className="relative flex items-center justify-between border-b border-white/10 px-5 py-3.5">
        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-slate-400">
          SYS.TOPOLOGY // PIPELINE
        </span>
        <span className="inline-flex items-center gap-2 font-mono text-[11px] text-brand-cyan">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan animate-pulse" aria-hidden="true" />
          LIVE MODEL
        </span>
      </div>

      {/* Interactive 3-Tier Stack */}
      <div className="relative p-5 sm:p-6 space-y-3">
        {tiers.map((tier, idx) => {
          const isSelected = activeTier === idx;
          const Icon = tier.icon;
          return (
            <div key={tier.id} className="relative">
              <button
                type="button"
                onMouseEnter={() => setActiveTier(idx)}
                onFocus={() => setActiveTier(idx)}
                onClick={() => setActiveTier(idx)}
                className={`w-full text-left rounded-xl border p-4 transition-all duration-200 ${
                  isSelected
                    ? 'border-brand-cyan/50 bg-dark-hover/90 shadow-[0_0_24px_-8px_rgba(6,182,212,0.35)]'
                    : 'border-white/10 bg-dark-primary/60 hover:border-white/25'
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <div
                    className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${tier.accent}`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-brand-cyan">
                        {tier.code}
                      </span>
                      <span className="font-mono text-[10px] text-slate-500">
                        {isSelected ? 'ACTIVE' : `L0${idx + 1}`}
                      </span>
                    </div>
                    <p className="mt-1 font-display text-base font-semibold text-slate-50">
                      {tier.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">{tier.detail}</p>
                  </div>
                </div>
              </button>

              {idx < tiers.length - 1 && (
                <div className="flex justify-center py-0.5" aria-hidden="true">
                  <div
                    className={`h-3 w-px transition-colors ${
                      activeTier === idx || activeTier === idx + 1
                        ? 'bg-brand-cyan/70'
                        : 'bg-white/15'
                    }`}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer Telemetry Readout */}
      <div className="relative flex items-center justify-between border-t border-white/10 bg-dark-primary/50 px-5 py-3 font-mono text-[11px] text-slate-400">
        <span>LOGIC FIRST → ARCHITECTURE → SOFTWARE</span>
        <span className="text-slate-300">0{activeTier + 1}/03</span>
      </div>
    </div>
  );
}
