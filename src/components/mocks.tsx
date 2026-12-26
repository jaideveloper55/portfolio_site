// A browser frame, and sketches of the two projects without a screenshot that can be shown.
// The sketches are pure HTML/SVG so they stay crisp and light.

export function Chrome({ title, children, dark = false }: { title: string; children: React.ReactNode; dark?: boolean }) {
  return (
    <div
      className={`overflow-hidden rounded-[22px] border shadow-[0_30px_60px_-30px_rgb(var(--shadow-rgb)/0.45)] ${
        dark ? "border-white/10 bg-night-2" : "border-line bg-surface"
      }`}
    >
      <div aria-hidden className={`flex items-center gap-2 border-b px-4 py-3 ${dark ? "border-white/10" : "border-line"}`}>
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff6159]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c941]" />
        <span className={`ml-3 truncate rounded-md px-3 py-1 text-[11px] ${dark ? "bg-white/5 text-white/50" : "bg-paper text-mist"}`}>{title}</span>
      </div>
      {children}
    </div>
  );
}

const Bar = ({ w, className = "" }: { w: string; className?: string }) => <span className={`block h-2 rounded-full ${className}`} style={{ width: w }} />;

export function ErpMock() {
  const items = ["20 L can", "1 L case", "500 ml case", "300 ml case", "Event order", "Dispenser"];
  return (
    <Chrome title="erp / billing & POS">
      <div className="grid grid-cols-1 gap-3 p-3.5 sm:grid-cols-[1.4fr_1fr]">
        <div className="grid grid-cols-3 gap-2">
          {items.map((it, i) => (
            <div key={it} className={`rounded-xl border p-2.5 ${i === 0 ? "border-cobalt bg-cobalt-soft/60" : "border-line bg-paper/60"}`}>
              <div className={`mb-3 h-7 w-5 rounded-md ${i === 0 ? "bg-cobalt" : "bg-ink/15"}`} />
              <p className="truncate text-[10.5px] font-semibold text-ink">{it}</p>
              <Bar w="45%" className="mt-1.5 bg-ink/10" />
            </div>
          ))}
        </div>
        <div className="flex flex-col rounded-xl border border-line bg-paper/60 p-3">
          <p className="text-[11px] font-semibold text-ink">Current bill</p>
          <div className="mt-2 space-y-2 border-b border-dashed border-line pb-2.5">
            {["70%", "55%", "62%"].map((w, i) => (
              <div key={i} className="flex items-center justify-between gap-2">
                <Bar w={w} className="bg-ink/15" />
                <Bar w="18%" className="bg-ink/25" />
              </div>
            ))}
          </div>
          <div className="mt-2.5 flex items-center justify-between">
            <span className="text-[11px] text-slate">Total</span>
            <Bar w="30%" className="h-3 bg-ink" />
          </div>
          <span className="mt-auto block rounded-lg bg-ink py-2 text-center text-[10.5px] font-semibold text-on-ink">Print bill</span>
        </div>
      </div>
    </Chrome>
  );
}

export function PathMock() {
  const nodes = [
    { x: 40, y: 120, l: "Agent" },
    { x: 150, y: 60, l: "Hop 2" },
    { x: 150, y: 180, l: "Hop 3" },
    { x: 270, y: 110, l: "ISP" },
    { x: 390, y: 70, l: "Edge" },
    { x: 470, y: 150, l: "Target" },
  ];
  const edges: [number, number, boolean][] = [
    [0, 1, false],
    [0, 2, false],
    [1, 3, false],
    [2, 3, true],
    [3, 4, false],
    [4, 5, false],
  ];
  return (
    <Chrome title="pathmetrics / path view" dark>
      <div className="p-3.5">
        <div className="mb-3 grid grid-cols-3 gap-2">
          {["Latency", "Loss", "Jitter"].map((k, i) => (
            <div key={k} className="rounded-xl bg-white/5 p-2.5">
              <p className="text-[10px] text-white/50">{k}</p>
              <Bar w={["55%", "30%", "40%"][i]} className={`mt-2 h-2.5 ${i === 1 ? "bg-amber" : "bg-white/70"}`} />
            </div>
          ))}
        </div>
        <svg viewBox="0 0 510 230" className="w-full" role="presentation">
          {edges.map(([a, b, warn], i) => (
            <line
              key={i}
              x1={nodes[a].x}
              y1={nodes[a].y}
              x2={nodes[b].x}
              y2={nodes[b].y}
              stroke={warn ? "#e8a33d" : "#8b88f8"}
              strokeWidth={warn ? 3 : 2}
              strokeDasharray={warn ? "6 6" : undefined}
              opacity={0.9}
            />
          ))}
          {nodes.map((n, i) => (
            <g key={i}>
              <circle cx={n.x} cy={n.y} r={13} fill="#1f2228" stroke={i === 2 ? "#e8a33d" : "#8b88f8"} strokeWidth={2.5} />
              <circle cx={n.x} cy={n.y} r={4.5} fill={i === 2 ? "#e8a33d" : "#eceafd"} />
              <text x={n.x} y={n.y + 32} textAnchor="middle" fontSize="12" fill="rgb(255 255 255 / 0.55)" fontFamily="inherit">
                {n.l}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </Chrome>
  );
}
