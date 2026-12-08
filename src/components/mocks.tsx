// Illustrative UI sketches of each project (not screenshots). Pure HTML/SVG so they stay crisp and light.

function Chrome({ title, children, dark = false }: { title: string; children: React.ReactNode; dark?: boolean }) {
  return (
    <div
      className={`overflow-hidden rounded-[22px] border shadow-[0_30px_60px_-30px_rgb(var(--shadow-rgb)/0.45)] ${
        dark ? "border-white/10 bg-night-2" : "border-line bg-surface"
      }`}
    >
      <div className={`flex items-center gap-2 border-b px-4 py-3 ${dark ? "border-white/10" : "border-line"}`}>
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

export function CrmMock() {
  const cols = [
    { name: "New leads", count: 18, cards: [["AK", "Meta Ads"], ["RS", "Google Form"], ["PV", "Meta Ads"]] },
    { name: "Counselling", count: 9, cards: [["MN", "IELTS 7.0"], ["DJ", "Call booked"]] },
    { name: "Applied", count: 6, cards: [["SR", "UK · Sept"], ["TK", "Docs pending"]] },
    { name: "Enrolled", count: 4, cards: [["LA", "Fee paid"]] },
  ];
  return (
    <Chrome title="crm / lead pipeline">
      <div className="grid grid-cols-2 gap-2.5 bg-paper/60 p-3.5 sm:grid-cols-4">
        {cols.map((c, ci) => (
          <div key={c.name} className={`min-w-0 ${ci > 1 ? "hidden sm:block" : ""}`}>
            <div className="mb-2 flex items-center justify-between px-1">
              <span className="truncate text-[11px] font-semibold text-ink">{c.name}</span>
              <span className="rounded-full bg-ink/5 px-1.5 text-[10px] text-slate">{c.count}</span>
            </div>
            <div className="space-y-2">
              {c.cards.map(([who, tag], i) => (
                <div key={i} className={`rounded-xl border bg-surface p-2.5 ${ci === 1 && i === 0 ? "border-cobalt shadow-[0_6px_16px_-8px_var(--color-cobalt)]" : "border-line"}`}>
                  <div className="flex items-center gap-2">
                    <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-[9px] font-bold ${ci === 3 ? "bg-amber/20 text-ink" : "bg-cobalt-soft text-cobalt"}`}>{who}</span>
                    <Bar w="60%" className="bg-ink/15" />
                  </div>
                  <span className="mt-2 inline-block rounded-md bg-paper px-1.5 py-0.5 text-[9.5px] text-slate">{tag}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Chrome>
  );
}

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

export function ShopMock() {
  return (
    <Chrome title="shop / storefront">
      <div className="p-3.5">
        <div className="mb-3 flex items-center justify-between">
          <Bar w="22%" className="h-3 bg-ink" />
          <div className="flex items-center gap-3">
            <Bar w="40px" className="bg-ink/15" />
            <Bar w="40px" className="bg-ink/15" />
            <span className="relative grid h-7 w-7 place-items-center rounded-full bg-paper">
              <span className="h-3 w-3 rounded-[3px] border-[1.5px] border-ink" />
              <span className="absolute -right-1 -top-1 grid h-3.5 w-3.5 place-items-center rounded-full bg-cobalt text-[8px] font-bold text-white">2</span>
            </span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <div key={i}>
              <div className={`aspect-square rounded-xl sm:aspect-[4/5] ${["bg-cobalt-soft", "bg-amber/25", "bg-paper", "bg-ink/10"][i]}`} />
              <Bar w="80%" className="mt-2 bg-ink/20" />
              <Bar w="40%" className="mt-1.5 bg-ink/40" />
            </div>
          ))}
        </div>
      </div>
    </Chrome>
  );
}

const BEV_FLAVOURS = [
  { name: "Paneer Soda", dot: "#e98aaa" },
  { name: "Pineapple", dot: "#e9cf55" },
  { name: "Blueberry", dot: "#6d5ccc" },
  { name: "Orange", dot: "#f08a2c" },
  { name: "Cola", dot: "#7a3b22" },
];

export function BeverageMock() {
  return (
    <Chrome title="gochillz / flavours" dark>
      <div className="bg-[#0b0b11] p-3.5 sm:p-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-3.5 rounded-sm bg-[#d9b35b]" />
            <Bar w="52px" className="bg-[#f7f2e8]/70" />
          </span>
          <span className="rounded-full bg-[#d9b35b] px-2.5 py-1 text-[9px] font-semibold text-[#0b0b11]">Become a distributor</span>
        </div>

        <div className="grid grid-cols-[1.15fr_1fr] items-center gap-2">
          <div className="min-w-0">
            <span className="inline-block rounded-full border border-white/10 px-2 py-0.5 text-[8.5px] tracking-[0.12em] text-[#f3dc9b]">ROYAL BEVERAGE</span>
            <p className="display mt-2 text-[17px] font-extrabold leading-[1.02] text-[#f7f2e8] sm:text-[22px]">
              Pop the cap.
              <br />
              <span className="text-[#d9b35b]">Feel the chill.</span>
            </p>
            <Bar w="85%" className="mt-3 bg-white/15" />
            <Bar w="60%" className="mt-1.5 bg-white/15" />
            <div className="mt-3 flex gap-1.5">
              <span className="h-5 w-16 rounded-full bg-[#f7f2e8]" />
              <span className="h-5 w-14 rounded-full border border-white/20" />
            </div>
          </div>

          <div className="relative mx-auto h-[150px] w-[90px] sm:h-[176px] sm:w-[104px]">
            <svg viewBox="0 0 100 200" className="h-full w-full overflow-visible">
              <defs>
                <clipPath id="bev-bottle">
                  <path d="M40 20H60V38C60 46 78 52 78 70V176C78 188 70 194 50 194C30 194 22 188 22 176V70C22 52 40 46 40 38Z" />
                </clipPath>
              </defs>
              <ellipse cx="50" cy="197" rx="30" ry="4" fill="black" opacity="0.5" />
              <g clipPath="url(#bev-bottle)">
                <rect x="0" y="58" width="100" height="150" className="bev-liquid" fill="#e98aaa" opacity="0.88" />
                {[30, 46, 62, 38, 56].map((x, i) => (
                  <circle key={i} cx={x} cy={176} r={1.6 + (i % 2)} fill="white" opacity="0" className="bev-bubble" style={{ animationDelay: `${i * 0.6}s` }} />
                ))}
                <rect x="27" y="62" width="5" height="112" rx="2.5" fill="white" opacity="0.22" />
              </g>
              <path d="M40 20H60V38C60 46 78 52 78 70V176C78 188 70 194 50 194C30 194 22 188 22 176V70C22 52 40 46 40 38Z" fill="none" stroke="white" strokeOpacity="0.28" strokeWidth="1.5" />
              <rect x="21" y="104" width="58" height="40" rx="3" fill="#f7f2e8" opacity="0.95" />
              <text x="50" y="125" textAnchor="middle" fontSize="13" fontWeight="800" fontStyle="italic" fill="#2f7a32" fontFamily="inherit">
                GoChillz
              </text>
              <text x="50" y="137" textAnchor="middle" fontSize="6.5" fontWeight="600" fill="#2f7a32" fontFamily="inherit">
                200 ml
              </text>
              <rect x="35" y="4" width="30" height="17" rx="3" fill="#2f7a32" />
              <rect x="35" y="16" width="30" height="3" fill="#256227" />
            </svg>
            <div className="absolute -bottom-1 -right-6 rounded-lg border border-white/10 bg-white/5 px-2 py-1 backdrop-blur sm:-right-8">
              <p className="text-[6.5px] tracking-[0.14em] text-white/45">NOW POURING</p>
              <p className="relative h-[13px] w-[62px] text-[10px] font-semibold text-[#f7f2e8]">
                {BEV_FLAVOURS.map((f, i) => (
                  <span key={f.name} className="bev-name absolute left-0 top-0 whitespace-nowrap" style={{ animationDelay: `${i * 3}s` }}>
                    {f.name}
                  </span>
                ))}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-3 flex gap-1.5 overflow-hidden">
          {BEV_FLAVOURS.map((f, i) => (
            <span
              key={f.name}
              className={`flex shrink-0 items-center gap-1 rounded-full border px-2 py-1 text-[9px] ${i === 1 ? "border-white/40 text-[#f7f2e8]" : "border-white/10 text-white/55"}`}
            >
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: f.dot }} />
              {f.name}
            </span>
          ))}
        </div>
      </div>
    </Chrome>
  );
}

export function VirtuaMock() {
  const nav = ["Dashboard", "Merchants", "Approvals", "Payments", "Payouts", "Reels"];
  const kpis = [
    { k: "GMV", w: "62%" },
    { k: "Orders", w: "48%" },
    { k: "Payouts", w: "55%" },
  ];
  const queue = [
    { who: "SM", what: "Merchant application", tag: "New" },
    { who: "KR", what: "Product approval", tag: "Review" },
    { who: "AV", what: "Reel approval", tag: "Review" },
  ];
  return (
    <div className="relative pb-6 pr-6 sm:pb-8 sm:pr-10">
    <Chrome title="virtua pay / admin dashboard">
      <div className="flex bg-paper/60">
        <aside className="hidden w-[30%] shrink-0 flex-col gap-1 border-r border-line bg-surface p-2.5 sm:flex">
          <div className="mb-2 flex rounded-lg bg-paper p-0.5 text-[9px] font-semibold">
            <span className="flex-1 rounded-md bg-ink py-1 text-center text-on-ink">Admin</span>
            <span className="flex-1 py-1 text-center text-slate">Merchant</span>
          </div>
          {nav.map((n, i) => (
            <span key={n} className={`flex items-center gap-1.5 rounded-md px-2 py-1.5 text-[10px] ${i === 0 ? "bg-cobalt-soft font-semibold text-cobalt" : "text-slate"}`}>
              <span className={`h-1.5 w-1.5 rounded-full ${i === 0 ? "bg-cobalt" : "bg-ink/20"}`} />
              {n}
            </span>
          ))}
        </aside>

        <div className="min-w-0 flex-1 p-3">
          <div className="grid grid-cols-3 gap-2">
            {kpis.map((m, i) => (
              <div key={m.k} className="rounded-xl border border-line bg-surface p-2">
                <p className="text-[9.5px] text-slate">{m.k}</p>
                <Bar w={m.w} className={`mt-1.5 h-2.5 ${i === 0 ? "bg-cobalt" : "bg-ink/70"}`} />
              </div>
            ))}
          </div>

          <div className="mt-2 rounded-xl border border-line bg-surface p-2">
            <p className="text-[9.5px] font-semibold text-ink">Payments this week</p>
            <svg viewBox="0 0 220 60" className="mt-1 w-full" role="presentation">
              <path d="M0 48 C25 44 35 30 60 32 S95 18 120 22 S160 8 185 12 S210 6 220 4 V60 H0 Z" fill="var(--color-cobalt)" opacity="0.12" />
              <path className="virtua-line" d="M0 48 C25 44 35 30 60 32 S95 18 120 22 S160 8 185 12 S210 6 220 4" fill="none" stroke="var(--color-cobalt)" strokeWidth="2" strokeLinecap="round" pathLength={1} />
            </svg>
          </div>

          <div className="mt-2 space-y-1.5">
            {queue.map((q, i) => (
              <div key={q.what} className="flex items-center gap-2 rounded-lg border border-line bg-surface px-2 py-1.5">
                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-cobalt-soft text-[8px] font-bold text-cobalt">{q.who}</span>
                <span className="min-w-0 flex-1 truncate text-[9.5px] text-ink">{q.what}</span>
                <span className={`rounded-md px-1.5 py-0.5 text-[8.5px] font-semibold ${i === 0 ? "bg-amber/20 text-ink" : "bg-paper text-slate"}`}>{q.tag}</span>
                <span className="rounded-md bg-ink px-1.5 py-0.5 text-[8.5px] font-semibold text-on-ink">Approve</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Chrome>
      <VirtuaPhone />
    </div>
  );
}

function VirtuaPhone() {
  return (
    <div className="absolute bottom-0 right-0 w-[34%] max-w-[150px] rotate-[3deg] rounded-[22px] border-[5px] border-night-2 bg-night-2 shadow-[0_30px_60px_-20px_rgb(var(--shadow-rgb)/0.6)]">
      <div className="relative aspect-[9/17] overflow-hidden rounded-[17px] bg-gradient-to-b from-[#3b2a6b] via-[#1d2b5c] to-[#0e1424]">
        <div className="absolute left-1/2 top-1.5 h-1.5 w-8 -translate-x-1/2 rounded-full bg-black/60" />
        <div className="absolute left-2 right-2 top-5 flex items-center justify-between text-[7px] font-semibold text-white/80">
          <span>Reels</span>
          <span className="rounded-full bg-white/15 px-1.5 py-0.5">● 1,240</span>
        </div>
        <div className="absolute right-1.5 top-1/3 flex flex-col items-center gap-2 text-[6.5px] text-white/70">
          <span className="h-4 w-4 rounded-full bg-white/20" />
          <span>12.4k</span>
          <span className="h-4 w-4 rounded-full bg-white/20" />
        </div>
        <div className="absolute bottom-2 left-2 right-2 rounded-lg bg-white/95 p-1.5">
          <p className="truncate text-[7.5px] font-semibold text-[#0e1424]">Field Watch</p>
          <div className="mt-0.5 flex items-center justify-between">
            <span className="text-[7px] text-[#0e1424]/70">₹2,499</span>
            <span className="rounded bg-cobalt px-1.5 py-0.5 text-[6.5px] font-semibold text-white">Buy</span>
          </div>
        </div>
      </div>
    </div>
  );
}
