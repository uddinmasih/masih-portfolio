import type { ArtVariant } from "@/content/projects";

type ProjectArtProps = {
  variant: ArtVariant;
  className?: string;
  decorative?: boolean;
  label?: string;
};

const palette: Record<ArtVariant, { a: string; b: string; soft: string }> = {
  llm: { a: "#8B5CF6", b: "#C4B5FD", soft: "rgba(139,92,246,0.18)" },
  web: { a: "#38BDF8", b: "#A5F3FC", soft: "rgba(56,189,248,0.16)" },
  vision: { a: "#34D399", b: "#A7F3D0", soft: "rgba(52,211,153,0.15)" },
  frames: { a: "#38BDF8", b: "#BAE6FD", soft: "rgba(56,189,248,0.15)" },
  chart: { a: "#FBBF24", b: "#FDE68A", soft: "rgba(251,191,36,0.14)" },
};

function Base({ variant }: { variant: ArtVariant }) {
  const { a, b } = palette[variant];
  return (
    <>
      <defs>
        <pattern id={`grid-${variant}`} width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M32 0H0V32" fill="none" stroke="rgba(255,255,255,0.045)" strokeWidth="1" />
        </pattern>
        <linearGradient id={`grad-${variant}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={a} />
          <stop offset="100%" stopColor={b} />
        </linearGradient>
        <radialGradient id={`glow-${variant}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={a} stopOpacity="0.38" />
          <stop offset="100%" stopColor={a} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`fade-${variant}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={a} stopOpacity="0" />
          <stop offset="50%" stopColor={b} stopOpacity="0.9" />
          <stop offset="100%" stopColor={a} stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="#0B0E15" />
      <rect width="800" height="500" fill={`url(#grid-${variant})`} />
    </>
  );
}

function LlmArt() {
  return (
    <>
      <Base variant="llm" />
      <circle cx="400" cy="250" r="230" fill="url(#glow-llm)" />

      {/* Prompt card */}
      <g>
        <rect x="46" y="138" width="212" height="224" rx="16" fill="#10141E" stroke="rgba(255,255,255,0.12)" />
        <circle cx="68" cy="162" r="4" fill="#8B5CF6" />
        <circle cx="82" cy="162" r="4" fill="rgba(255,255,255,0.22)" />
        <circle cx="96" cy="162" r="4" fill="rgba(255,255,255,0.22)" />
        <text x="232" y="166" textAnchor="end" fill="#7C8598" fontSize="10" fontFamily="var(--font-jetbrains-mono), monospace" letterSpacing="1.4">
          PROMPT
        </text>
        <line x1="64" y1="184" x2="240" y2="184" stroke="rgba(255,255,255,0.08)" />
        <rect x="66" y="204" width="52" height="7" rx="3.5" fill="#8B5CF6" opacity="0.9" />
        <rect x="124" y="204" width="90" height="7" rx="3.5" fill="rgba(255,255,255,0.22)" />
        <rect x="66" y="224" width="112" height="7" rx="3.5" fill="rgba(255,255,255,0.14)" />
        <rect x="184" y="224" width="52" height="7" rx="3.5" fill="rgba(196,181,253,0.5)" />
        <rect x="66" y="244" width="72" height="7" rx="3.5" fill="rgba(255,255,255,0.14)" />
        <rect x="66" y="270" width="152" height="30" rx="8" fill="rgba(139,92,246,0.12)" stroke="rgba(139,92,246,0.35)" />
        <rect x="78" y="282" width="84" height="6" rx="3" fill="rgba(196,181,253,0.7)" />
        <rect x="66" y="316" width="96" height="7" rx="3.5" fill="rgba(255,255,255,0.14)" />
        <rect x="168" y="316" width="46" height="7" rx="3.5" fill="rgba(255,255,255,0.22)" />
        <rect x="66" y="336" width="130" height="7" rx="3.5" fill="rgba(255,255,255,0.08)" />
      </g>

      {/* Connectors */}
      <path d="M258 248 C 296 248, 302 250, 322 250" stroke="rgba(196,181,253,0.55)" strokeWidth="1.5" strokeDasharray="5 6" fill="none" />
      <path d="M478 250 C 502 250, 510 248, 542 248" stroke="rgba(196,181,253,0.55)" strokeWidth="1.5" strokeDasharray="5 6" fill="none" />
      <circle cx="290" cy="249" r="3.5" fill="#C4B5FD" />
      <circle cx="514" cy="249" r="3.5" fill="#C4B5FD" />

      {/* Model core */}
      <circle cx="400" cy="250" r="102" fill="none" stroke="rgba(139,92,246,0.2)" strokeDasharray="3 8" />
      <circle cx="400" cy="250" r="82" fill="none" stroke="rgba(139,92,246,0.32)" />
      <circle cx="400" cy="250" r="70" fill="none" stroke="rgba(139,92,246,0.16)" />
      <circle cx="400" cy="250" r="56" fill="#151226" stroke="url(#grad-llm)" strokeWidth="1.5" />
      <circle cx="400" cy="250" r="56" fill="url(#glow-llm)" />
      {/* Neural nodes */}
      <g stroke="rgba(196,181,253,0.55)" strokeWidth="1.2">
        <line x1="378" y1="232" x2="400" y2="218" />
        <line x1="400" y1="218" x2="422" y2="232" />
        <line x1="378" y1="232" x2="386" y2="262" />
        <line x1="422" y1="232" x2="414" y2="262" />
        <line x1="386" y1="262" x2="414" y2="262" />
        <line x1="400" y1="218" x2="400" y2="250" />
        <line x1="400" y1="250" x2="386" y2="262" />
        <line x1="400" y1="250" x2="414" y2="262" />
        <line x1="378" y1="232" x2="400" y2="250" />
        <line x1="422" y1="232" x2="400" y2="250" />
        <line x1="400" y1="250" x2="430" y2="284" />
        <line x1="414" y1="262" x2="430" y2="284" />
      </g>
      <g fill="#C4B5FD">
        <circle cx="378" cy="232" r="4.5" />
        <circle cx="400" cy="218" r="4.5" />
        <circle cx="422" cy="232" r="4.5" />
        <circle cx="386" cy="262" r="4.5" />
        <circle cx="414" cy="262" r="4.5" />
        <circle cx="400" cy="250" r="5.5" fill="#fff" />
        <circle cx="430" cy="284" r="4" fill="#8B5CF6" />
      </g>
      <rect x="356" y="94" width="88" height="24" rx="12" fill="rgba(139,92,246,0.14)" stroke="rgba(139,92,246,0.4)" />
      <text x="400" y="110" textAnchor="middle" fill="#C4B5FD" fontSize="9.5" fontFamily="var(--font-jetbrains-mono), monospace" letterSpacing="1.6">
        LLM CORE
      </text>

      {/* Evaluation card */}
      <g>
        <rect x="542" y="122" width="212" height="252" rx="16" fill="#10141E" stroke="rgba(255,255,255,0.12)" />
        <text x="560" y="150" fill="#7C8598" fontSize="10" fontFamily="var(--font-jetbrains-mono), monospace" letterSpacing="1.4">
          EVALUATION
        </text>
        <circle cx="734" cy="147" r="4" fill="#34D399" />
        <line x1="558" y1="164" x2="738" y2="164" stroke="rgba(255,255,255,0.08)" />
        {[
          { y: 184, w: 118, ok: true, label: "Instruction" },
          { y: 234, w: 92, ok: true, label: "Relevance" },
          { y: 284, w: 132, ok: true, label: "Quality" },
        ].map((row) => (
          <g key={row.label}>
            <rect x="558" y={row.y - 14} width="180" height="38" rx="9" fill="rgba(255,255,255,0.035)" stroke="rgba(255,255,255,0.07)" />
            <circle cx="576" cy={row.y + 5} r="8" fill={row.ok ? "rgba(52,211,153,0.16)" : "rgba(255,255,255,0.1)"} />
            <path d={`M572 ${row.y + 5} l3 3 l5 -6`} stroke="#34D399" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <text x="592" y={row.y + 9} fill="#C9D0DE" fontSize="11" fontFamily="var(--font-inter), sans-serif">
              {row.label}
            </text>
            <rect x="702" y={row.y - 4} width={row.w * 0.25} height="5" rx="2.5" fill="rgba(196,181,253,0.55)" />
          </g>
        ))}
      </g>

      {/* Footer pill */}
      <g>
        <rect x="248" y="414" width="304" height="34" rx="17" fill="rgba(15,19,28,0.9)" stroke="rgba(255,255,255,0.1)" />
        <text x="400" y="435" textAnchor="middle" fill="#9AA2B4" fontSize="10" fontFamily="var(--font-jetbrains-mono), monospace" letterSpacing="1.4">
          PROMPT · EVALUATE · IMPROVE
        </text>
      </g>
    </>
  );
}

function WebArt() {
  return (
    <>
      <Base variant="web" />
      <circle cx="430" cy="250" r="270" fill="url(#glow-web)" />

      {/* Browser window */}
      <g>
        <rect x="86" y="66" width="590" height="368" rx="18" fill="#0F131C" stroke="rgba(255,255,255,0.14)" />
        <path d="M86 110 H676" stroke="rgba(255,255,255,0.1)" />
        <circle cx="112" cy="88" r="5" fill="#F87171" opacity="0.75" />
        <circle cx="128" cy="88" r="5" fill="#FBBF24" opacity="0.75" />
        <circle cx="144" cy="88" r="5" fill="#34D399" opacity="0.75" />
        <rect x="236" y="76" width="244" height="24" rx="12" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.07)" />
        <text x="358" y="92" textAnchor="middle" fill="#8E97A9" fontSize="10" fontFamily="var(--font-jetbrains-mono), monospace">
          masihuddin.dev
        </text>

        {/* Mini nav */}
        <rect x="114" y="132" width="40" height="12" rx="6" fill="url(#grad-web)" />
        <rect x="466" y="135" width="30" height="6" rx="3" fill="rgba(255,255,255,0.22)" />
        <rect x="506" y="135" width="30" height="6" rx="3" fill="rgba(255,255,255,0.22)" />
        <rect x="546" y="135" width="30" height="6" rx="3" fill="rgba(255,255,255,0.22)" />
        <rect x="594" y="128" width="52" height="19" rx="9.5" fill="rgba(56,189,248,0.16)" stroke="rgba(56,189,248,0.5)" />

        {/* Copy */}
        <rect x="114" y="188" width="96" height="20" rx="10" fill="rgba(56,189,248,0.12)" stroke="rgba(56,189,248,0.35)" />
        <circle cx="127" cy="198" r="3" fill="#34D399" />
        <rect x="136" y="195" width="62" height="6" rx="3" fill="rgba(165,243,252,0.75)" />

        <text x="114" y="260" fill="#FFFFFF" fontSize="34" fontWeight="700" fontFamily="var(--font-space-grotesk), sans-serif" letterSpacing="-1.2">
          Building with
        </text>
        <text x="114" y="300" fill="#7DD3FC" fontSize="34" fontWeight="700" fontFamily="var(--font-space-grotesk), sans-serif" letterSpacing="-1.2">
          code &amp; AI.
        </text>

        <rect x="114" y="324" width="242" height="7" rx="3.5" fill="rgba(255,255,255,0.2)" />
        <rect x="114" y="340" width="210" height="7" rx="3.5" fill="rgba(255,255,255,0.12)" />
        <rect x="114" y="356" width="176" height="7" rx="3.5" fill="rgba(255,255,255,0.12)" />

        <rect x="114" y="386" width="92" height="28" rx="8" fill="url(#grad-web)" />
        <rect x="218" y="386" width="92" height="28" rx="8" fill="none" stroke="rgba(255,255,255,0.2)" />

        {/* Visual panel inside browser */}
        <rect x="398" y="172" width="248" height="218" rx="16" fill="rgba(255,255,255,0.025)" stroke="rgba(255,255,255,0.09)" />
        <circle cx="522" cy="282" r="76" fill="none" stroke="rgba(56,189,248,0.22)" strokeDasharray="4 7" />
        <circle cx="522" cy="282" r="54" fill="none" stroke="rgba(139,92,246,0.35)" />
        <circle cx="522" cy="282" r="34" fill="rgba(56,189,248,0.1)" stroke="url(#grad-web)" strokeWidth="1.5" />
        <circle cx="522" cy="282" r="8" fill="#A5F3FC" />
        <circle cx="598" cy="282" r="4.5" fill="#38BDF8" />
        <circle cx="522" cy="206" r="3.5" fill="#C4B5FD" />
        <circle cx="446" cy="318" r="3" fill="#34D399" />
        <rect x="414" y="186" width="76" height="22" rx="6" fill="#121826" stroke="rgba(255,255,255,0.1)" />
        <text x="452" y="201" textAnchor="middle" fill="#7DD3FC" fontSize="9" fontFamily="var(--font-jetbrains-mono), monospace">
          {"<UI />"}
        </text>
        <rect x="556" y="358" width="76" height="22" rx="6" fill="#121826" stroke="rgba(255,255,255,0.1)" />
        <text x="594" y="373" textAnchor="middle" fill="#C4B5FD" fontSize="9" fontFamily="var(--font-jetbrains-mono), monospace">
          {"{ API }"}
        </text>
      </g>

      {/* Mobile frame */}
      <g>
        <rect x="656" y="248" width="104" height="190" rx="20" fill="#0F131C" stroke="rgba(255,255,255,0.18)" />
        <rect x="686" y="260" width="44" height="6" rx="3" fill="rgba(255,255,255,0.18)" />
        <rect x="672" y="286" width="54" height="6" rx="3" fill="rgba(56,189,248,0.7)" />
        <rect x="672" y="304" width="72" height="12" rx="4" fill="rgba(255,255,255,0.85)" />
        <rect x="672" y="322" width="58" height="12" rx="4" fill="#7DD3FC" opacity="0.85" />
        <rect x="672" y="346" width="72" height="5" rx="2.5" fill="rgba(255,255,255,0.2)" />
        <rect x="672" y="358" width="56" height="5" rx="2.5" fill="rgba(255,255,255,0.12)" />
        <rect x="672" y="382" width="50" height="22" rx="7" fill="url(#grad-web)" />
      </g>

      {/* Floating chips */}
      <g>
        <rect x="596" y="98" width="132" height="34" rx="10" fill="#10141E" stroke="rgba(255,255,255,0.12)" />
        <circle cx="616" cy="115" r="5" fill="#34D399" opacity="0.9" />
        <text x="630" y="119" fill="#C9D0DE" fontSize="10" fontFamily="var(--font-jetbrains-mono), monospace">
          Responsive
        </text>
      </g>
      <g>
        <rect x="30" y="360" width="126" height="34" rx="10" fill="#10141E" stroke="rgba(255,255,255,0.12)" />
        <circle cx="50" cy="377" r="5" fill="#38BDF8" />
        <text x="64" y="381" fill="#C9D0DE" fontSize="10" fontFamily="var(--font-jetbrains-mono), monospace">
          Accessible
        </text>
      </g>
    </>
  );
}

function VisionArt() {
  return (
    <>
      <Base variant="vision" />
      <circle cx="360" cy="250" r="250" fill="url(#glow-vision)" />

      {/* Image canvas */}
      <g>
        <rect x="64" y="72" width="500" height="336" rx="18" fill="#0D1219" stroke="rgba(255,255,255,0.12)" />
        <rect x="84" y="92" width="460" height="296" rx="10" fill="#0F1722" />
        {/* Scene shapes */}
        <path d="M84 340 L220 230 L330 310 L430 220 L544 330 V388 H84 Z" fill="rgba(52,211,153,0.08)" />
        <circle cx="462" cy="158" r="28" fill="rgba(52,211,153,0.12)" stroke="rgba(52,211,153,0.3)" />
        <rect x="152" y="176" width="92" height="138" rx="10" fill="rgba(96,165,250,0.12)" stroke="rgba(147,197,253,0.28)" />
        <rect x="318" y="162" width="112" height="82" rx="12" fill="rgba(196,181,253,0.1)" stroke="rgba(196,181,253,0.25)" />
        <rect x="286" y="296" width="76" height="76" rx="14" fill="rgba(251,191,36,0.1)" stroke="rgba(251,191,36,0.25)" />

        {/* Bounding boxes */}
        <g stroke="url(#grad-vision)" strokeWidth="1.8" fill="none">
          <rect x="136" y="160" width="122" height="168" rx="4" />
          <rect x="304" y="148" width="142" height="110" rx="4" />
          <rect x="272" y="282" width="104" height="104" rx="4" />
        </g>
        <g fill="#0B0E15" stroke="rgba(52,211,153,0.5)" strokeWidth="1">
          <rect x="136" y="136" width="76" height="20" rx="4" />
          <rect x="304" y="124" width="86" height="20" rx="4" />
          <rect x="272" y="258" width="68" height="20" rx="4" />
        </g>
        <g fill="#A7F3D0" fontSize="9" fontFamily="var(--font-jetbrains-mono), monospace">
          <text x="146" y="150">object_01</text>
          <text x="314" y="138">object_02</text>
          <text x="282" y="272">object_03</text>
        </g>
        {/* Corner handles */}
        {[
          [136, 160],
          [258, 160],
          [136, 328],
          [258, 328],
          [304, 148],
          [446, 148],
          [304, 258],
          [446, 258],
        ].map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x - 3} y={y - 3} width="6" height="6" fill="#A7F3D0" />
        ))}
        {/* Scan line */}
        <rect x="84" y="236" width="460" height="2" fill="url(#fade-vision)" />
      </g>

      {/* QA panel */}
      <g>
        <rect x="592" y="86" width="156" height="322" rx="16" fill="#10141E" stroke="rgba(255,255,255,0.12)" />
        <text x="610" y="116" fill="#7C8598" fontSize="9.5" fontFamily="var(--font-jetbrains-mono), monospace" letterSpacing="1.4">
          QA PIPELINE
        </text>
        <line x1="608" y1="130" x2="732" y2="130" stroke="rgba(255,255,255,0.08)" />
        {[
          { label: "Bounding boxes", y: 154 },
          { label: "Class labels", y: 202 },
          { label: "Edge cases", y: 250 },
          { label: "Guideline check", y: 298 },
          { label: "Final review", y: 346 },
        ].map((step, index) => (
          <g key={step.label}>
            <circle cx="620" cy={step.y} r="10" fill={index < 4 ? "rgba(52,211,153,0.16)" : "rgba(255,255,255,0.06)"} stroke={index < 4 ? "rgba(52,211,153,0.5)" : "rgba(255,255,255,0.14)"} />
            {index < 4 ? (
              <path d={`M615 ${step.y} l3.5 3.5 l6 -7`} stroke="#34D399" strokeWidth="1.7" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            ) : (
              <circle cx="620" cy={step.y} r="3" fill="#7C8598" />
            )}
            <text x="638" y={step.y + 4} fill="#C9D0DE" fontSize="11" fontFamily="var(--font-inter), sans-serif">
              {step.label}
            </text>
          </g>
        ))}
      </g>

      {/* Footer chip */}
      <g>
        <rect x="64" y="430" width="230" height="32" rx="16" fill="rgba(15,19,28,0.9)" stroke="rgba(255,255,255,0.1)" />
        <text x="179" y="450" textAnchor="middle" fill="#9AA2B4" fontSize="9.5" fontFamily="var(--font-jetbrains-mono), monospace" letterSpacing="1.2">
          PYTHON · OPENCV · PANDAS
        </text>
      </g>
    </>
  );
}

function Hand({ rotate = 0, x, y, color }: { rotate?: number; x: number; y: number; color: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`} fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <rect x="-21" y="-8" width="42" height="46" rx="14" fill="rgba(56,189,248,0.06)" />
      <path d="M-14 -8 V-38" />
      <path d="M-4 -8 V-48" />
      <path d="M6 -8 V-44" />
      <path d="M16 -8 V-32" />
      <path d="M-21 14 L-42 2" />
    </g>
  );
}

function FramesArt() {
  const frames = [
    { label: "F 001", x: 104, rotate: -20 },
    { label: "F 002", x: 254, rotate: -6 },
    { label: "F 003", x: 404, rotate: 8 },
    { label: "F 004", x: 554, rotate: 22 },
  ];
  return (
    <>
      <Base variant="frames" />
      <circle cx="400" cy="220" r="260" fill="url(#glow-frames)" />

      <g>
        <rect x="70" y="86" width="660" height="318" rx="18" fill="#0E121B" stroke="rgba(255,255,255,0.12)" />
        <text x="96" y="118" fill="#7C8598" fontSize="10" fontFamily="var(--font-jetbrains-mono), monospace" letterSpacing="1.5">
          FRAME-LEVEL ANNOTATION
        </text>
        <circle cx="700" cy="114" r="4" fill="#38BDF8" />
        <text x="688" y="118" textAnchor="end" fill="#8E97A9" fontSize="10" fontFamily="var(--font-jetbrains-mono), monospace">
          gesture / open_palm
        </text>
        <line x1="96" y1="132" x2="704" y2="132" stroke="rgba(255,255,255,0.08)" />

        {frames.map((frame, index) => (
          <g key={frame.label}>
            <rect
              x={frame.x}
              y="150"
              width="132"
              height="186"
              rx="12"
              fill={index === 1 ? "rgba(56,189,248,0.06)" : "rgba(255,255,255,0.025)"}
              stroke={index === 1 ? "rgba(56,189,248,0.6)" : "rgba(255,255,255,0.1)"}
            />
            <text x={frame.x + 14} y="172" fill={index === 1 ? "#7DD3FC" : "#7C8598"} fontSize="9.5" fontFamily="var(--font-jetbrains-mono), monospace">
              {frame.label}
            </text>
            <Hand x={frame.x + 66} y={262} rotate={frame.rotate} color={index === 1 ? "#7DD3FC" : "rgba(186,230,253,0.5)"} />
            {index === 1 ? (
              <>
                <path d={`M${frame.x + 6} 154 h18 M${frame.x + 6} 154 v18`} stroke="#7DD3FC" strokeWidth="2" fill="none" />
                <path d={`M${frame.x + 126} 332 h-18 M${frame.x + 126} 332 v-18`} stroke="#7DD3FC" strokeWidth="2" fill="none" />
              </>
            ) : null}
          </g>
        ))}

        {/* Timeline */}
        <line x1="96" y1="366" x2="704" y2="366" stroke="rgba(255,255,255,0.14)" />
        <rect x="96" y="366" width="244" height="3" rx="1.5" fill="url(#grad-frames)" />
        {[170, 320, 470, 620].map((x, index) => (
          <g key={x}>
            <path d={`M${x} 358 l8 8 l-8 8 l-8 -8 Z`} fill={index === 1 ? "#7DD3FC" : "#0E121B"} stroke={index === 1 ? "#7DD3FC" : "rgba(186,230,253,0.5)"} strokeWidth="1.5" />
            <text x={x} y="388" textAnchor="middle" fill="#6B7487" fontSize="8.5" fontFamily="var(--font-jetbrains-mono), monospace">
              0{index + 1}
            </text>
          </g>
        ))}
      </g>

      <g>
        <rect x="588" y="42" width="160" height="32" rx="16" fill="rgba(15,19,28,0.92)" stroke="rgba(255,255,255,0.1)" />
        <text x="668" y="62" textAnchor="middle" fill="#9AA2B4" fontSize="9.5" fontFamily="var(--font-jetbrains-mono), monospace" letterSpacing="1.1">
          PYTHON · OPENCV
        </text>
      </g>
    </>
  );
}

function ChartArt() {
  const bars = [
    { x: 136, h: 86 },
    { x: 188, h: 128 },
    { x: 240, h: 102 },
    { x: 292, h: 162 },
    { x: 344, h: 140 },
    { x: 396, h: 196 },
    { x: 448, h: 176 },
  ];
  const points = [
    [140, 244],
    [190, 218],
    [244, 232],
    [292, 196],
    [342, 184],
    [396, 152],
    [452, 138],
  ];
  return (
    <>
      <Base variant="chart" />
      <circle cx="360" cy="250" r="250" fill="url(#glow-chart)" />

      {/* Main chart card */}
      <g>
        <rect x="64" y="78" width="466" height="330" rx="18" fill="#0F131C" stroke="rgba(255,255,255,0.12)" />
        <text x="90" y="112" fill="#7C8598" fontSize="10" fontFamily="var(--font-jetbrains-mono), monospace" letterSpacing="1.4">
          DOWNLOAD DRIVERS / REGRESSION
        </text>
        <circle cx="498" cy="108" r="4" fill="#FBBF24" />
        <line x1="90" y1="126" x2="504" y2="126" stroke="rgba(255,255,255,0.08)" />

        {/* grid lines */}
        {[168, 216, 264, 312].map((y) => (
          <line key={y} x1="104" y1={y} x2="504" y2={y} stroke="rgba(255,255,255,0.055)" strokeDasharray="3 6" />
        ))}
        {/* Bars */}
        {bars.map((bar) => (
          <rect key={bar.x} x={bar.x} y={352 - bar.h} width="32" height={bar.h} rx="6" fill="url(#grad-chart)" opacity="0.38" />
        ))}
        {/* Trend line */}
        <polyline
          points={points.map(([x, y]) => `${x},${y}`).join(" ")}
          fill="none"
          stroke="#FDE68A"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Dots */}
        {points.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="4.5" fill="#0F131C" stroke="#FBBF24" strokeWidth="2" />
        ))}
        {/* Axis */}
        <line x1="104" y1="352" x2="504" y2="352" stroke="rgba(255,255,255,0.16)" />
        <line x1="104" y1="150" x2="104" y2="352" stroke="rgba(255,255,255,0.1)" />
        <g fill="#6B7487" fontSize="8.5" fontFamily="var(--font-jetbrains-mono), monospace">
          <text x="140" y="378">PRICE</text>
          <text x="238" y="378">RATING</text>
          <text x="342" y="378">REVIEWS</text>
          <text x="450" y="378">SIZE</text>
        </g>
      </g>

      {/* Side cards */}
      <g>
        <rect x="554" y="78" width="186" height="152" rx="16" fill="#0F131C" stroke="rgba(255,255,255,0.12)" />
        <text x="574" y="106" fill="#7C8598" fontSize="9.5" fontFamily="var(--font-jetbrains-mono), monospace" letterSpacing="1.3">
          MODEL FIT
        </text>
        <path d="M572 190 C 606 182, 640 158, 716 130" stroke="#FBBF24" strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M572 204 C 606 198, 652 180, 716 160" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" fill="none" strokeDasharray="4 5" />
        <circle cx="640" cy="166" r="4" fill="#FDE68A" />
        <text x="574" y="220" fill="#9AA2B4" fontSize="9" fontFamily="var(--font-jetbrains-mono), monospace">
          regression · evaluation
        </text>
      </g>

      <g>
        <rect x="554" y="252" width="186" height="156" rx="16" fill="#0F131C" stroke="rgba(255,255,255,0.12)" />
        <text x="574" y="280" fill="#7C8598" fontSize="9.5" fontFamily="var(--font-jetbrains-mono), monospace" letterSpacing="1.3">
          DASHBOARD
        </text>
        {[
          { w: 132, y: 302, color: "#FBBF24", opacity: 0.9 },
          { w: 96, y: 326, color: "#FDE68A", opacity: 0.55 },
          { w: 114, y: 350, color: "#FBBF24", opacity: 0.45 },
          { w: 72, y: 374, color: "#FDE68A", opacity: 0.4 },
        ].map((bar) => (
          <rect key={bar.y} x="574" y={bar.y} width={bar.w} height="9" rx="4.5" fill={bar.color} opacity={bar.opacity} />
        ))}
      </g>

      <g>
        <rect x="64" y="432" width="224" height="30" rx="15" fill="rgba(15,19,28,0.9)" stroke="rgba(255,255,255,0.1)" />
        <text x="176" y="451" textAnchor="middle" fill="#9AA2B4" fontSize="9.5" fontFamily="var(--font-jetbrains-mono), monospace" letterSpacing="1.2">
          PYTHON · REGRESSION · POWER BI
        </text>
      </g>
    </>
  );
}

export function ProjectArt({ variant, className, decorative = false, label }: ProjectArtProps) {
  const accessibility = decorative
    ? { "aria-hidden": true as const }
    : { role: "img" as const, "aria-label": label ?? `${variant} project illustration` };

  return (
    <svg
      viewBox="0 0 800 500"
      className={className}
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
      {...accessibility}
    >
      {variant === "llm" && <LlmArt />}
      {variant === "web" && <WebArt />}
      {variant === "vision" && <VisionArt />}
      {variant === "frames" && <FramesArt />}
      {variant === "chart" && <ChartArt />}
    </svg>
  );
}
