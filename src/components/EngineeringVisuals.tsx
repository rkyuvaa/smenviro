import { CheckCircle2, FlaskConical, Layers, ShieldCheck } from "lucide-react";

export function ReclamationHeroDiagram() {
  return (
    <div className="rounded-xl border border-white/15 bg-[#161B18] p-6 shadow-2xl">
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#84CC16]">
            Closed-Loop Recovery
          </p>
          <p className="mt-0.5 text-sm font-semibold text-white">
            Green Sand Reclamation Flow
          </p>
        </div>
        <span className="rounded bg-[#143D2B] px-2.5 py-1 text-xs font-bold text-[#84CC16]">
          8 Stages
        </span>
      </div>

      <svg
        viewBox="0 0 420 220"
        className="mt-5 w-full"
        role="img"
        aria-label="Diagram showing spent green sand entering magnetic separation, crushing, drying, mechanical scrubbing, air grading, and lab testing to produce reclaimed silica sand"
      >
        <defs>
          <linearGradient id="sandFlowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3F4441" />
            <stop offset="50%" stopColor="#143D2B" />
            <stop offset="100%" stopColor="#84CC16" />
          </linearGradient>
        </defs>

        {/* Flow line */}
        <path
          d="M 45 62 L 375 62 M 375 62 L 375 154 M 375 154 L 45 154"
          fill="none"
          stroke="url(#sandFlowGrad)"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Top Row: Stages 1-4 */}
        {[
          { x: 45, label: "01", name: "Intake" },
          { x: 155, label: "02", name: "Magnetic" },
          { x: 265, label: "03", name: "Crush & Screen" },
          { x: 375, label: "04", name: "Drying" },
        ].map((node) => (
          <g key={node.label} transform={`translate(${node.x}, 62)`}>
            <circle r="18" fill="#1F2421" stroke="#84CC16" strokeWidth="2" />
            <text
              y="4"
              textAnchor="middle"
              fill="#84CC16"
              fontSize="11"
              fontWeight="700"
            >
              {node.label}
            </text>
            <text
              y="-28"
              textAnchor="middle"
              fill="#E5E7EB"
              fontSize="10.5"
              fontWeight="600"
            >
              {node.name}
            </text>
          </g>
        ))}

        {/* Bottom Row: Stages 8-5 (right to left) */}
        {[
          { x: 375, label: "05", name: "Scrubbing" },
          { x: 265, label: "06", name: "Air Grading" },
          { x: 155, label: "07", name: "Thermal" },
          { x: 45, label: "08", name: "Lab Verified" },
        ].map((node) => (
          <g key={node.label} transform={`translate(${node.x}, 154)`}>
            <circle
              r="18"
              fill={node.label === "08" ? "#84CC16" : "#143D2B"}
              stroke="#84CC16"
              strokeWidth="2"
            />
            <text
              y="4"
              textAnchor="middle"
              fill={node.label === "08" ? "#143D2B" : "#FFFFFF"}
              fontSize="11"
              fontWeight="700"
            >
              {node.label}
            </text>
            <text
              y="36"
              textAnchor="middle"
              fill="#E5E7EB"
              fontSize="10.5"
              fontWeight="600"
            >
              {node.name}
            </text>
          </g>
        ))}
      </svg>

      <div className="mt-4 grid grid-cols-3 gap-3 border-t border-white/10 pt-4 text-xs">
        <div>
          <p className="text-white/55">Removed</p>
          <p className="mt-0.5 font-semibold text-white">Dead Clay &amp; Fines</p>
        </div>
        <div>
          <p className="text-white/55">Verified</p>
          <p className="mt-0.5 font-semibold text-white">AFS, LOI &amp; Moisture</p>
        </div>
        <div>
          <p className="text-white/55">Outcome</p>
          <p className="mt-0.5 font-semibold text-[#84CC16]">Mould-Ready Sand</p>
        </div>
      </div>
    </div>
  );
}

export function SandGrainComparison() {
  return (
    <div className="rounded-lg border border-[#DCE2DE] bg-white p-5">
      <p className="text-xs font-bold uppercase tracking-wider text-[#4D7C0F]">
        Grain-Level Recovery
      </p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div className="flex items-center gap-4 rounded border border-[#E2E6E3] bg-[#F7F8F7] p-3.5">
          <svg
            width="56"
            height="56"
            viewBox="0 0 56 56"
            className="shrink-0"
            aria-hidden="true"
          >
            <circle cx="28" cy="28" r="24" fill="#2E3531" />
            <circle
              cx="28"
              cy="28"
              r="18"
              fill="#525B56"
              stroke="#1F2421"
              strokeDasharray="4 3"
              strokeWidth="2"
            />
            <circle cx="28" cy="28" r="11" fill="#D4B475" />
          </svg>
          <div>
            <p className="text-sm font-bold text-[#1F2421]">Before</p>
            <p className="text-xs text-[#424A45]">
              Silica core trapped in dead clay &amp; carbon shell
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded border border-[#143D2B]/25 bg-[#F0F7F3] p-3.5">
          <svg
            width="56"
            height="56"
            viewBox="0 0 56 56"
            className="shrink-0"
            aria-hidden="true"
          >
            <circle
              cx="28"
              cy="28"
              r="22"
              fill="#143D2B"
              fillOpacity="0.1"
              stroke="#84CC16"
              strokeWidth="2"
            />
            <circle cx="28" cy="28" r="14" fill="#C9A66B" />
          </svg>
          <div>
            <p className="text-sm font-bold text-[#143D2B]">After</p>
            <p className="text-xs text-[#424A45]">
              Clean silica grain graded for moulding reuse
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function LabVerificationCard() {
  return (
    <div className="mt-6 rounded-lg border border-[#DCE2DE] bg-white p-5">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded bg-[#143D2B] text-[#84CC16]">
          <FlaskConical className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <p className="text-sm font-bold text-[#1F2421]">
            Lot-Wise Quality Protocol
          </p>
          <p className="text-xs text-[#525B56]">
            6-point laboratory check before dispatch
          </p>
        </div>
      </div>
      <ul className="mt-4 space-y-2.5 border-t border-[#E6EAE7] pt-4 text-xs text-[#424A45]">
        <li className="flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#143D2B]" aria-hidden="true" />
          <span>Grain fineness &amp; sieve distribution verified</span>
        </li>
        <li className="flex items-center gap-2">
          <Layers className="h-4 w-4 shrink-0 text-[#143D2B]" aria-hidden="true" />
          <span>Active vs. total clay separation measured</span>
        </li>
        <li className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 shrink-0 text-[#143D2B]" aria-hidden="true" />
          <span>LOI, moisture, pH &amp; ADV documented per batch</span>
        </li>
      </ul>
    </div>
  );
}
