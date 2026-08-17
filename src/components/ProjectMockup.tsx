/**
 * ProjectMockup — art-directed SVG "screenshots" that replace stock photos.
 *
 * Each project renders a full browser window (chrome + scene) drawn in SVG
 * with the site's neutral ramp and emerald accent, so light and dark mode
 * both look native. Real screenshots of the projects can replace these later
 * — the scenes are designed to read as deliberate mockups in the meantime,
 * never as generic stock.
 */

import type { JSX } from "react";

export type ProjectVariant = "dashboard" | "ecommerce" | "portfolio" | "network";

const urls: Record<ProjectVariant, string> = {
  dashboard: "helpdesk.local",
  ecommerce: "northgoods.shop",
  portfolio: "subashchaudhary.com",
  network: "dc-kathmandu.local",
};

/* Shared browser chrome — dots, address pill, status light. */
function Chrome({ url }: { url: string }) {
  return (
    <g>
      <rect width="800" height="44" fill="var(--background)" />
      <rect y="44" width="800" height="1" className="fill-neutral-200" />
      <circle cx="28" cy="22" r="4" className="fill-neutral-300" />
      <circle cx="44" cy="22" r="4" className="fill-neutral-300" />
      <circle cx="60" cy="22" r="4" className="fill-neutral-300" />
      <rect x="80" y="12" width="300" height="20" rx="10" className="fill-neutral-100" />
      <text
        x="230"
        y="26"
        textAnchor="middle"
        fontSize="11"
        className="fill-neutral-400 font-mono"
      >
        {url}
      </text>
      <circle cx="756" cy="22" r="6" className="fill-emerald-500" />
    </g>
  );
}

/* IT Support Dashboard — sidebar, stat cards, bar chart, ticket table. */
function DashboardScene() {
  const nav = [
    { label: "Dashboard", active: true },
    { label: "Tickets", active: false },
    { label: "Assets", active: false },
    { label: "Reports", active: false },
    { label: "Settings", active: false },
  ];
  const bars = [70, 95, 60, 120, 85, 140, 110];
  const rows = [
    { status: "done" },
    { status: "open" },
    { status: "open" },
    { status: "done" },
  ];
  return (
    <g>
      {/* Sidebar */}
      <rect y="45" width="150" height="555" className="fill-background" />
      <rect x="149" y="45" width="1" height="555" className="fill-neutral-200" />
      <rect x="24" y="70" width="12" height="12" className="fill-emerald-600" />
      <text x="44" y="81" fontSize="11" fontWeight="700" className="fill-neutral-700 font-mono">
        HELPDESK
      </text>
      {nav.map((item, i) => {
        const y = 126 + i * 42;
        return (
          <g key={item.label}>
            {item.active ? (
              <rect x="0" y={y - 12} width="2" height="26" className="fill-emerald-600" />
            ) : null}
            <rect
              x="24"
              y={y - 4}
              width="8"
              height="8"
              className={item.active ? "fill-emerald-600" : "fill-neutral-300"}
            />
            <rect
              x="44"
              y={y - 1}
              width="70"
              height="4"
              className={item.active ? "fill-neutral-600" : "fill-neutral-300"}
            />
          </g>
        );
      })}
      <circle cx="28" cy="536" r="4" className="fill-emerald-500" />
      <text x="44" y="541" fontSize="9" className="fill-neutral-500 font-mono">
        ALL SYSTEMS OK
      </text>

      {/* Header */}
      <text x="185" y="86" fontSize="20" fontWeight="700" className="fill-neutral-800">
        Overview
      </text>
      <rect x="585" y="66" width="180" height="20" rx="10" className="fill-neutral-100" />
      <circle cx="603" cy="76" r="4" className="fill-neutral-300" />
      <rect x="614" y="74" width="50" height="4" className="fill-neutral-300" />
      <text x="682" y="80" fontSize="9" className="fill-neutral-400 font-mono">
        SEARCH
      </text>

      {/* Stat cards */}
      {[
        { label: "OPEN TICKETS", value: "128", x: 180, delta: "▲ 12%" },
        { label: "IN PROGRESS", value: "34", x: 385, delta: "▼ 4%" },
        { label: "RESOLVED", value: "1,204", x: 590, delta: "▲ 9%", w: 175 },
      ].map((card) => (
        <g key={card.label}>
          <rect
            x={card.x}
            y="104"
            width={card.w ?? 185}
            height="86"
            className="fill-white dark:fill-neutral-950 stroke-neutral-200"
          />
          <text
            x={card.x + 16}
            y={130}
            fontSize="9"
            className="fill-neutral-400 font-mono"
          >
            {card.label}
          </text>
          <text
            x={card.x + 16}
            y={164}
            fontSize="24"
            fontWeight="700"
            className="fill-neutral-800"
          >
            {card.value}
          </text>
          <text
            x={card.x + 16}
            y={182}
            fontSize="9"
            fontWeight="600"
            className="fill-emerald-600 font-mono"
          >
            {card.delta}
          </text>
        </g>
      ))}

      {/* Bar chart */}
      <rect x="180" y="210" width="590" height="150" className="fill-white dark:fill-neutral-950 stroke-neutral-200" />
      <text x="196" y="236" fontSize="12" fontWeight="700" className="fill-neutral-700">
        Tickets this week
      </text>
      {bars.map((h, i) => (
        <rect
          key={i}
          x={210 + i * 76}
          y={330 - h}
          width="36"
          height={h}
          className={i === 5 ? "fill-emerald-600" : "fill-neutral-200"}
        />
      ))}
      <rect x="200" y="330" width="540" height="1" className="fill-neutral-200" />

      {/* Ticket table */}
      <rect x="180" y="380" width="590" height="190" className="fill-white dark:fill-neutral-950 stroke-neutral-200" />
      <text x="196" y="406" fontSize="9" className="fill-neutral-400 font-mono">
        TICKET
      </text>
      <text x="400" y="406" fontSize="9" className="fill-neutral-400 font-mono">
        STATUS
      </text>
      <text x="560" y="406" fontSize="9" className="fill-neutral-400 font-mono">
        PRIORITY
      </text>
      {rows.map((row, i) => {
        const y = 432 + i * 40;
        return (
          <g key={i}>
            <circle
              cx="200"
              cy={y + 5}
              r="4"
              className={row.status === "done" ? "fill-emerald-500" : "fill-neutral-300"}
            />
            <rect x="214" y={y + 2} width="150" height="5" className="fill-neutral-300" />
            <rect x="400" y={y} width="40" height="12" rx="6" className="fill-neutral-100" />
            <text
              x="420"
              y={y + 10}
              textAnchor="middle"
              fontSize="8"
              className="fill-neutral-500 font-mono"
            >
              {row.status === "done" ? "DONE" : "OPEN"}
            </text>
            <text x="560" y={y + 10} fontSize="9" className="fill-neutral-500 font-mono">
              {["HIGH", "MED", "LOW", "MED"][i]}
            </text>
          </g>
        );
      })}
    </g>
  );
}

/* E-commerce — header, hero with CTA, product grid. */
function EcommerceScene() {
  const tiles = [
    { x: 60, tag: "NEW" },
    { x: 250, tag: "BEST" },
    { x: 440, tag: null },
    { x: 630, tag: "SALE" },
  ];
  return (
    <g>
      {/* Top nav */}
      <text x="60" y="86" fontSize="16" fontWeight="700" className="fill-neutral-800">
        NORTH
        <tspan className="fill-emerald-600">.</tspan>
      </text>
      {[
        { label: "HOME", x: 560 },
        { label: "SHOP", x: 630 },
        { label: "ABOUT", x: 700 },
        { label: "CART", x: 764 },
      ].map((link, i) => (
        <text
          key={link.label}
          x={link.x}
          y={i === 3 ? 92 : 88}
          fontSize="10"
          className={i === 1 ? "fill-emerald-600 font-mono" : "fill-neutral-500 font-mono"}
        >
          {link.label}
        </text>
      ))}

      {/* Hero */}
      <text x="60" y="178" fontSize="42" fontWeight="700" className="fill-neutral-800">
        GOODS FOR
      </text>
      <text x="60" y="230" fontSize="42" fontWeight="700" className="fill-neutral-800">
        EVERYDAY
        <tspan className="fill-emerald-600">.</tspan>
      </text>
      <text x="60" y="266" fontSize="12" className="fill-neutral-500">
        Simple, durable products — shipped worldwide.
      </text>
      <rect x="60" y="292" width="132" height="36" className="fill-emerald-600" />
      <text x="126" y="315" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-white">
        SHOP NOW
      </text>
      <rect x="520" y="120" width="220" height="190" className="fill-neutral-200" />
      <circle cx="630" cy="215" r="52" className="fill-neutral-100" />
      <circle cx="630" cy="215" r="20" className="fill-neutral-300" />
      <rect x="520" y="318" width="220" height="1" className="fill-neutral-200" />
      <text x="520" y="332" fontSize="9" className="fill-neutral-400 font-mono">
        SPRING / 2026
      </text>

      {/* Product grid */}
      {tiles.map((tile) => (
        <g key={tile.x}>
          <rect
            x={tile.x}
            y="360"
            width="170"
            height="200"
            className="fill-white dark:fill-neutral-950 stroke-neutral-200"
          />
          <rect x={tile.x + 12} y="372" width="146" height="110" className="fill-neutral-100" />
          <circle cx={tile.x + 85} cy="427" r="24" className="fill-neutral-200" />
          <rect x={tile.x + 12} y="500" width="90" height="5" className="fill-neutral-300" />
          <text x={tile.x + 12} y="534" fontSize="13" fontWeight="700" className="fill-emerald-600">
            $24
          </text>
          {tile.tag ? (
            <text
              x={tile.x + 12}
              y="540"
              textAnchor="end"
              fontSize="8"
              className="fill-neutral-400 font-mono"
              transform={`translate(${146} 0)`}
            >
              {tile.tag}
            </text>
          ) : null}
        </g>
      ))}
    </g>
  );
}

/* Portfolio — a miniature editorial site in the site's own language. */
function PortfolioScene() {
  const cols = [
    { x: 60, label: "01 / ABOUT" },
    { x: 300, label: "02 / WORK" },
    { x: 540, label: "03 / CONTACT" },
  ];
  return (
    <g>
      <text x="60" y="84" fontSize="13" fontWeight="700" className="fill-neutral-800">
        SUBASH
        <tspan className="fill-emerald-600">.</tspan>
      </text>
      <text x="540" y="84" fontSize="9" className="fill-neutral-400 font-mono">
        PORTFOLIO — 2026
      </text>

      <text
        x="60"
        y="196"
        fontSize="48"
        fontWeight="700"
        className="fill-neutral-800"
        letterSpacing="-0.02em"
      >
        DIGITAL
      </text>
      <text
        x="60"
        y="256"
        fontSize="48"
        fontWeight="700"
        className="fill-neutral-800"
        letterSpacing="-0.02em"
      >
        SOLUTIONS
        <tspan className="fill-emerald-600">.</tspan>
      </text>
      <text x="60" y="300" fontSize="9" className="fill-neutral-400 font-mono">
        KATHMANDU / NEPAL — SYSTEMS &amp; DESIGN
      </text>

      <rect x="60" y="332" width="680" height="1" className="fill-neutral-200" />

      {cols.map((col, i) => (
        <g key={col.label}>
          <text x={col.x} y={376} fontSize="9" className="fill-neutral-500 font-mono">
            {col.label}
          </text>
          {[0, 1, 2].map((line) => (
            <rect
              key={line}
              x={col.x}
              y={396 + line * 18}
              width={i === 0 ? 150 : 140}
              height="4"
              className="fill-neutral-300"
            />
          ))}
        </g>
      ))}

      <rect x="60" y="500" width="680" height="1" className="fill-neutral-200" />
      <text x="60" y="540" fontSize="9" className="fill-neutral-400 font-mono">
        © 2026 — ALL RIGHTS RESERVED
      </text>
      <circle cx="738" cy="536" r="4" className="fill-emerald-500" />
    </g>
  );
}

/* Network — rack, core switch, ISP cloud, clients. */
function NetworkScene() {
  return (
    <g>
      {/* Rack */}
      <text x="155" y="106" textAnchor="middle" fontSize="9" className="fill-neutral-400 font-mono">
        RACK — EDGE-01
      </text>
      <rect
        x="80"
        y="120"
        width="150"
        height="360"
        className="fill-white dark:fill-neutral-950 stroke-neutral-200"
      />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <rect x="96" y={140 + i * 64} width="118" height="48" className="fill-neutral-100" />
          <circle cx="112" cy={164 + i * 64} r="4" className="fill-emerald-500" />
          <rect x="124" y={156 + i * 64} width="60" height="4" className="fill-neutral-300" />
          <rect x="124" y={166 + i * 64} width="44" height="4" className="fill-neutral-300" />
        </g>
      ))}

      {/* Core switch */}
      <text x="450" y="238" textAnchor="middle" fontSize="9" className="fill-neutral-400 font-mono">
        CORE SWITCH
      </text>
      <rect
        x="360"
        y="252"
        width="180"
        height="80"
        rx="4"
        className="fill-white dark:fill-neutral-950 stroke-neutral-300"
      />
      <text x="450" y="290" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-neutral-700">
        SW-CORE
      </text>
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={382 + i * 16} cy="312" r="3" className="fill-emerald-500" />
      ))}

      {/* ISP cloud */}
      <circle cx="640" cy="140" r="30" className="fill-neutral-200" />
      <circle cx="588" cy="150" r="22" className="fill-neutral-200" />
      <circle cx="690" cy="150" r="22" className="fill-neutral-200" />
      <rect x="572" y="138" width="136" height="32" rx="16" className="fill-neutral-200" />
      <text x="640" y="196" textAnchor="middle" fontSize="9" className="fill-neutral-500 font-mono">
        ISP / CLOUD
      </text>

      {/* Clients */}
      {[220, 520].map((x, i) => (
        <g key={i}>
          <rect
            x={x}
            y="470"
            width="100"
            height="70"
            className="fill-white dark:fill-neutral-950 stroke-neutral-200"
          />
          <rect x={x + 20} y="484" width="60" height="30" className="fill-neutral-100" />
          <rect x={x + 36} y="528" width="28" height="4" className="fill-neutral-300" />
          <text
            x={x + 50}
            y={i === 0 ? 458 : 460}
            textAnchor="middle"
            fontSize="8"
            className="fill-neutral-400 font-mono"
          >
            {i === 0 ? "CLIENT-A" : "CLIENT-B"}
          </text>
        </g>
      ))}

      {/* Connectors */}
      <path
        d="M230 200 H330 V290 H360"
        fill="none"
        strokeWidth="1.5"
        className="stroke-neutral-300"
      />
      <path
        d="M540 292 H590 V170 H600"
        fill="none"
        strokeWidth="1.5"
        className="stroke-neutral-300"
      />
      <path d="M270 470 V410 H330 V340 H360" fill="none" strokeWidth="1.5" className="stroke-neutral-300" />
      <path d="M570 470 V420 H540 V340" fill="none" strokeWidth="1.5" className="stroke-neutral-300" />
      <circle cx="330" cy="290" r="4" className="fill-emerald-500" />
      <circle cx="590" cy="290" r="4" className="fill-emerald-500" />
    </g>
  );
}

const scenes: Record<ProjectVariant, () => JSX.Element> = {
  dashboard: DashboardScene,
  ecommerce: EcommerceScene,
  portfolio: PortfolioScene,
  network: NetworkScene,
};

export default function ProjectMockup({
  variant,
  label,
  className = "",
}: {
  variant: ProjectVariant;
  label: string;
  className?: string;
}) {
  const Scene = scenes[variant];
  return (
    <div
      role="img"
      aria-label={label}
      className={`h-full w-full ${className}`}
    >
      <svg
        viewBox="0 0 800 600"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        aria-hidden="true"
      >
        <Chrome url={urls[variant]} />
        <Scene />
      </svg>
    </div>
  );
}
