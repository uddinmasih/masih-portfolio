import type { ArtVariant } from "@/content/projects";

type ProjectArtProps = {
  variant: ArtVariant;
  className?: string;
  decorative?: boolean;
  label?: string;
};

/**
 * Project illustrations are drawn in the site's reviewer-desk palette:
 * warm paper, ink, and a single vermilion accent. No gradients or glows.
 */
const PAPER = "#efe9dd";
const SHEET = "#fbf8f1";
const INK = "#211c16";
const INK_SOFT = "#6a6053";
const MUTED = "#8f8577";
const RULE = "rgba(33,28,22,0.2)";
const RULE_SOFT = "rgba(33,28,22,0.1)";
const FILL_SOFT = "rgba(33,28,22,0.07)";
const FILL_MID = "rgba(33,28,22,0.16)";
const ACCENT = "#b83a1e";
const ACCENT_SOFT = "rgba(184,58,30,0.1)";
const ACCENT_RULE = "rgba(184,58,30,0.42)";
const MOSS = "#3f6b52";

const sans = "var(--font-instrument-sans), 'Instrument Sans', sans-serif";
const serif = "var(--font-newsreader), 'Newsreader', Georgia, serif";

function Base({ gridId }: { gridId: string }) {
  return (
    <>
      <defs>
        <pattern id={gridId} width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M32 0H0V32" fill="none" stroke="rgba(33,28,22,0.055)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="800" height="500" fill={PAPER} />
      <rect width="800" height="500" fill={`url(#${gridId})`} />
    </>
  );
}

function Tick({ x, y, color = ACCENT, size = 1 }: { x: number; y: number; color?: string; size?: number }) {
  return (
    <path
      d={`M${x - 4.5 * size} ${y + 0.5 * size} l${3.4 * size} ${3.4 * size} l${6.4 * size} ${-8.6 * size}`}
      stroke={color}
      strokeWidth={1.8 * size}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

function Arrow({ x1, x2, y }: { x1: number; x2: number; y: number }) {
  return (
    <g stroke={INK_SOFT} strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={`M${x1} ${y} H${x2}`} />
      <path d={`M${x2 - 6} ${y - 5} L${x2} ${y} L${x2 - 6} ${y + 5}`} />
    </g>
  );
}

function Caption({ children }: { children: string }) {
  return (
    <text x="400" y="462" textAnchor="middle" fill={INK_SOFT} fontSize="13" fontFamily={sans} fontWeight="500">
      {children}
    </text>
  );
}

function LlmArt() {
  return (
    <>
      <Base gridId="grid-llm" />

      {/* Prompt sheet */}
      <g>
        <rect x="38" y="108" width="218" height="252" rx="12" fill={SHEET} stroke={RULE} />
        <text x="58" y="136" fill={MUTED} fontSize="11" fontFamily={sans} fontWeight="600" letterSpacing="1.2">
          PROMPT
        </text>
        <line x1="58" y1="148" x2="236" y2="148" stroke={RULE_SOFT} />
        <rect x="58" y="164" width="72" height="8" rx="4" fill={INK} />
        <rect x="138" y="164" width="92" height="8" rx="4" fill={FILL_MID} />
        <rect x="58" y="186" width="118" height="8" rx="4" fill={FILL_MID} />
        <rect x="184" y="186" width="46" height="8" rx="4" fill={ACCENT} opacity="0.78" />
        <rect x="58" y="208" width="84" height="8" rx="4" fill={FILL_MID} />
        <rect x="58" y="236" width="156" height="30" rx="6" fill={ACCENT_SOFT} stroke={ACCENT_RULE} />
        <rect x="70" y="247" width="86" height="7" rx="3.5" fill={ACCENT} opacity="0.82" />
        <text x="58" y="298" fill={INK_SOFT} fontSize="12" fontFamily={sans}>
          Task and context
        </text>
        <text x="58" y="318" fill={MUTED} fontSize="11" fontFamily={sans}>
          What the model should do
        </text>
        <text x="58" y="334" fill={MUTED} fontSize="11" fontFamily={sans}>
          and how success is judged
        </text>
      </g>

      <Arrow x1={266} x2={292} y={234} />

      {/* Evaluation sheet */}
      <g>
        <rect x="300" y="76" width="212" height="316" rx="12" fill={SHEET} stroke={INK} strokeOpacity="0.5" />
        <text x="320" y="104" fill={INK} fontSize="11" fontFamily={sans} fontWeight="600" letterSpacing="1.2">
          EVALUATION
        </text>
        <circle cx="486" cy="100" r="4" fill={ACCENT} />
        <line x1="320" y1="116" x2="492" y2="116" stroke={RULE_SOFT} />

        {[
          { y: 140, label: "Instruction following", fill: 96 },
          { y: 206, label: "Relevance", fill: 72 },
          { y: 272, label: "Quality", fill: 110 },
        ].map((row) => (
          <g key={row.label}>
            <Tick x={326} y={row.y} />
            <text x="340" y={row.y + 4} fill={INK} fontSize="12.5" fontFamily={sans}>
              {row.label}
            </text>
            <rect x="320" y={row.y + 16} width="172" height="6" rx="3" fill={FILL_SOFT} />
            <rect x="320" y={row.y + 16} width={row.fill} height="6" rx="3" fill={row.fill > 100 ? ACCENT : INK} />
            <line x1="320" y1={row.y + 44} x2="492" y2={row.y + 44} stroke={RULE_SOFT} />
          </g>
        ))}
        <text x="320" y="356" fill={MUTED} fontSize="11" fontFamily={sans}>
          Checked against a rubric
        </text>
        <text x="320" y="372" fill={MUTED} fontSize="11" fontFamily={sans}>
          before feedback is written
        </text>
      </g>

      <Arrow x1={516} x2={542} y={234} />

      {/* Feedback sheet */}
      <g>
        <rect x="548" y="108" width="214" height="252" rx="12" fill={SHEET} stroke={RULE} />
        <text x="568" y="136" fill={MUTED} fontSize="11" fontFamily={sans} fontWeight="600" letterSpacing="1.2">
          FEEDBACK
        </text>
        <line x1="568" y1="148" x2="742" y2="148" stroke={RULE_SOFT} />
        {[170, 198, 256, 284].map((y, index) => (
          <g key={y}>
            <rect x="568" y={y} width={index % 2 === 0 ? 132 : 112} height="7" rx="3.5" fill={FILL_MID} />
            {index === 1 || index === 3 ? null : (
              <Tick x={722} y={y + 3.5} color={index === 0 ? ACCENT : MOSS} size={0.7} />
            )}
          </g>
        ))}
        <rect x="568" y="222" width="174" height="24" rx="6" fill={ACCENT_SOFT} stroke={ACCENT_RULE} />
        <rect x="580" y="231" width="108" height="6" rx="3" fill={ACCENT} opacity="0.8" />
        <text x="568" y="320" fill={INK_SOFT} fontSize="12" fontFamily={sans}>
          Notes go back to the prompt
        </text>
        <text x="568" y="336" fill={MUTED} fontSize="11" fontFamily={sans}>
          and the next review round
        </text>
      </g>

      <Caption>Prompt · evaluate · improve</Caption>
    </>
  );
}

function WebArt() {
  return (
    <>
      <Base gridId="grid-web" />

      {/* Desktop window */}
      <g>
        <rect x="52" y="62" width="512" height="336" rx="14" fill={SHEET} stroke={RULE} />
        <line x1="52" y1="98" x2="564" y2="98" stroke={RULE_SOFT} />
        <circle cx="76" cy="80" r="4.5" fill={FILL_MID} />
        <circle cx="92" cy="80" r="4.5" fill={FILL_MID} />
        <circle cx="108" cy="80" r="4.5" fill={ACCENT} opacity="0.8" />
        <rect x="204" y="69" width="208" height="22" rx="11" fill={FILL_SOFT} />
        <text x="308" y="84" textAnchor="middle" fill={INK_SOFT} fontSize="11" fontFamily={sans}>
          masihuddin.dev
        </text>

        {/* Mini nav */}
        <text x="76" y="128" fill={INK} fontSize="13" fontFamily={serif} fontWeight="600">
          Masih Uddin
        </text>
        <rect x="374" y="122" width="28" height="5" rx="2.5" fill={FILL_MID} />
        <rect x="410" y="122" width="28" height="5" rx="2.5" fill={FILL_MID} />
        <rect x="446" y="122" width="28" height="5" rx="2.5" fill={FILL_MID} />
        <rect x="490" y="114" width="52" height="22" rx="5" fill={INK} />

        {/* Mini headline */}
        <text x="76" y="184" fill={INK} fontSize="31" fontFamily={serif} fontWeight="500" letterSpacing="-0.6">
          I build full-stack
        </text>
        <text x="76" y="220" fill={INK} fontSize="31" fontFamily={serif} fontWeight="500" letterSpacing="-0.6">
          software and
        </text>
        <text x="76" y="256" fill={ACCENT} fontSize="31" fontFamily={serif} fontWeight="500" letterSpacing="-0.6">
          evaluate AI models.
        </text>

        <rect x="76" y="280" width="196" height="6" rx="3" fill={FILL_MID} />
        <rect x="76" y="294" width="164" height="6" rx="3" fill={FILL_SOFT} />
        <rect x="76" y="308" width="140" height="6" rx="3" fill={FILL_SOFT} />
        <rect x="76" y="340" width="96" height="28" rx="6" fill={INK} />
        <rect x="184" y="340" width="96" height="28" rx="6" fill="none" stroke={RULE} />

        {/* Mini review sheet inside the page */}
        <rect x="336" y="146" width="204" height="228" rx="10" fill={PAPER} stroke={RULE} />
        <text x="354" y="170" fill={MUTED} fontSize="10" fontFamily={sans} fontWeight="600" letterSpacing="1.1">
          PROFILE REVIEW
        </text>
        <line x1="354" y1="180" x2="522" y2="180" stroke={RULE_SOFT} />
        {[204, 240, 276, 312].map((y, index) => (
          <g key={y}>
            <Tick x={362} y={y} color={index === 2 ? ACCENT : INK_SOFT} size={0.7} />
            <rect x="378" y={y - 4} width={index === 1 ? 88 : 116} height="7" rx="3.5" fill={FILL_MID} />
            <rect x="378" y={y + 10} width={index === 0 ? 72 : 96} height="5" rx="2.5" fill={FILL_SOFT} />
          </g>
        ))}
      </g>

      {/* Phone */}
      <g>
        <rect x="600" y="176" width="146" height="244" rx="20" fill={SHEET} stroke={INK} strokeOpacity="0.42" />
        <rect x="654" y="188" width="38" height="5" rx="2.5" fill={FILL_MID} />
        <text x="618" y="226" fill={INK} fontSize="17" fontFamily={serif} fontWeight="500">
          Masih Uddin
        </text>
        <rect x="618" y="240" width="88" height="5" rx="2.5" fill={FILL_MID} />
        <rect x="618" y="266" width="104" height="8" rx="4" fill={INK} />
        <rect x="618" y="282" width="82" height="8" rx="4" fill={ACCENT} opacity="0.8" />
        <rect x="618" y="298" width="96" height="8" rx="4" fill={INK} />
        <line x1="618" y1="324" x2="728" y2="324" stroke={RULE_SOFT} />
        <rect x="618" y="338" width="110" height="5" rx="2.5" fill={FILL_MID} />
        <rect x="618" y="350" width="86" height="5" rx="2.5" fill={FILL_SOFT} />
        <rect x="618" y="378" width="72" height="24" rx="6" fill={INK} />
      </g>

      <g>
        <path d="M600 300 H570" stroke={INK_SOFT} strokeWidth="1.2" strokeDasharray="3 4" fill="none" />
        <text x="566" y="296" textAnchor="end" fill={INK_SOFT} fontSize="11.5" fontFamily={sans}>
          Same page, smaller screen
        </text>
      </g>

      <Caption>Responsive interface · Next.js, React, TypeScript</Caption>
    </>
  );
}

function VisionArt() {
  const boxes = [
    { x: 96, y: 146, w: 128, h: 152, label: "object_01" },
    { x: 262, y: 122, w: 148, h: 104, label: "object_02" },
    { x: 246, y: 250, w: 98, h: 96, label: "object_03" },
  ];
  return (
    <>
      <Base gridId="grid-vision" />

      {/* Image frame */}
      <g>
        <rect x="48" y="78" width="468" height="322" rx="12" fill={SHEET} stroke={RULE} />
        <rect x="68" y="98" width="428" height="282" rx="6" fill={PAPER} />
        {/* Quiet scene */}
        <path d="M68 354 L190 260 L292 322 L382 248 L496 342 V380 H68 Z" fill={FILL_SOFT} />
        <circle cx="420" cy="152" r="24" fill={FILL_SOFT} stroke={FILL_MID} />
        <rect x="118" y="176" width="70" height="110" rx="8" fill={FILL_SOFT} stroke={FILL_MID} />
        <rect x="286" y="160" width="96" height="60" rx="8" fill={FILL_SOFT} stroke={FILL_MID} />
        <rect x="260" y="276" width="66" height="62" rx="8" fill={FILL_SOFT} stroke={FILL_MID} />

        {/* Bounding boxes */}
        {boxes.map((box, index) => (
          <g key={box.label}>
            <rect
              x={box.x}
              y={box.y}
              width={box.w}
              height={box.h}
              rx="3"
              fill="none"
              stroke={index === 0 ? ACCENT : INK}
              strokeWidth="1.6"
            />
            <rect x={box.x} y={box.y - 20} width="74" height="18" rx="3" fill={SHEET} stroke={index === 0 ? ACCENT_RULE : RULE} />
            <text x={box.x + 7} y={box.y - 7} fill={index === 0 ? ACCENT : INK_SOFT} fontSize="10.5" fontFamily={sans} fontWeight="500">
              {box.label}
            </text>
            {/* Corner handles */}
            <rect x={box.x - 3} y={box.y - 3} width="6" height="6" fill={index === 0 ? ACCENT : INK} />
            <rect x={box.x + box.w - 3} y={box.y + box.h - 3} width="6" height="6" fill={index === 0 ? ACCENT : INK} />
          </g>
        ))}

        {/* Scan line */}
        <line x1="68" y1="238" x2="496" y2="238" stroke={ACCENT} strokeWidth="1.4" strokeDasharray="6 5" />
        <text x="80" y="114" fill={MUTED} fontSize="10.5" fontFamily={sans} fontWeight="600" letterSpacing="1.1">
          FRAME 0142
        </text>
      </g>

      {/* QA panel */}
      <g>
        <rect x="544" y="78" width="212" height="322" rx="12" fill={SHEET} stroke={RULE} />
        <text x="564" y="106" fill={INK} fontSize="11" fontFamily={sans} fontWeight="600" letterSpacing="1.2">
          QA CHECKLIST
        </text>
        <line x1="564" y1="118" x2="736" y2="118" stroke={RULE_SOFT} />
        {[
          { label: "Bounding boxes", y: 148 },
          { label: "Class labels", y: 190 },
          { label: "Edge cases", y: 232 },
          { label: "Guideline check", y: 274 },
          { label: "Final review", y: 316 },
        ].map((step, index) => (
          <g key={step.label}>
            {index < 4 ? (
              <Tick x={570} y={step.y} color={index === 3 ? ACCENT : MOSS} size={0.8} />
            ) : (
              <circle cx="570" cy={step.y} r="4.5" fill="none" stroke={MUTED} strokeWidth="1.4" />
            )}
            <text x="586" y={step.y + 4} fill={index === 4 ? MUTED : INK_SOFT} fontSize="12.5" fontFamily={sans}>
              {step.label}
            </text>
            <line x1="564" y1={step.y + 20} x2="736" y2={step.y + 20} stroke={RULE_SOFT} />
          </g>
        ))}
        <text x="564" y="376" fill={MUTED} fontSize="11" fontFamily={sans}>
          Annotated, checked, then
        </text>
        <text x="564" y="392" fill={MUTED} fontSize="11" fontFamily={sans}>
          sent for a second pass
        </text>
      </g>

      <Caption>Object annotation · quality review · documentation</Caption>
    </>
  );
}

function Hand({ rotate = 0, x, y, color, fill }: { rotate?: number; x: number; y: number; color: string; fill: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`} fill="none" stroke={color} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="-20" y="-8" width="40" height="44" rx="13" fill={fill} />
      <path d="M-13 -8 V-36" />
      <path d="M-4 -8 V-46" />
      <path d="M5 -8 V-42" />
      <path d="M15 -8 V-30" />
      <path d="M-20 13 L-40 2" />
    </g>
  );
}

function FramesArt() {
  const frames = [
    { label: "F 001", x: 86, rotate: -18 },
    { label: "F 002", x: 244, rotate: -5 },
    { label: "F 003", x: 402, rotate: 7 },
    { label: "F 004", x: 560, rotate: 20 },
  ];
  return (
    <>
      <Base gridId="grid-frames" />

      <g>
        <rect x="48" y="78" width="704" height="292" rx="12" fill={SHEET} stroke={RULE} />
        <text x="70" y="106" fill={MUTED} fontSize="11" fontFamily={sans} fontWeight="600" letterSpacing="1.2">
          FRAME-LEVEL ANNOTATION
        </text>
        <text x="730" y="106" textAnchor="end" fill={INK_SOFT} fontSize="11.5" fontFamily={sans}>
          gesture / open_palm
        </text>
        <line x1="70" y1="118" x2="730" y2="118" stroke={RULE_SOFT} />

        {frames.map((frame, index) => {
          const active = index === 1;
          return (
            <g key={frame.label}>
              <rect
                x={frame.x}
                y="136"
                width="140"
                height="156"
                rx="8"
                fill={active ? ACCENT_SOFT : PAPER}
                stroke={active ? ACCENT : RULE}
                strokeWidth={active ? 1.5 : 1}
              />
              <text x={frame.x + 12} y="157" fill={active ? ACCENT : MUTED} fontSize="10.5" fontFamily={sans} fontWeight="600">
                {frame.label}
              </text>
              <Hand x={frame.x + 70} y={232} rotate={frame.rotate} color={active ? ACCENT : INK_SOFT} fill={active ? "rgba(251,248,241,0.7)" : "none"} />
              {active ? (
                <>
                  <path d={`M${frame.x + 7} 143 h16 M${frame.x + 7} 143 v16`} stroke={ACCENT} strokeWidth="1.8" fill="none" />
                  <path d={`M${frame.x + 133} 285 h-16 M${frame.x + 133} 285 v-16`} stroke={ACCENT} strokeWidth="1.8" fill="none" />
                </>
              ) : null}
            </g>
          );
        })}

        {/* Timeline */}
        <line x1="70" y1="330" x2="730" y2="330" stroke={FILL_MID} strokeWidth="1.4" />
        <rect x="70" y="330" width="288" height="3" rx="1.5" fill={INK} />
        {[
          { x: 164, active: false },
          { x: 322, active: true },
          { x: 480, active: false },
          { x: 638, active: false },
        ].map((point, index) => (
          <g key={point.x}>
            <rect
              x={point.x - 5}
              y="325"
              width="10"
              height="10"
              transform={`rotate(45 ${point.x} 330)`}
              fill={point.active ? ACCENT : SHEET}
              stroke={point.active ? ACCENT : INK_SOFT}
              strokeWidth="1.3"
            />
            <text x={point.x} y="354" textAnchor="middle" fill={MUTED} fontSize="10" fontFamily={sans}>
              0{index + 1}
            </text>
          </g>
        ))}
      </g>

      <Caption>Frame sequence · consistency checks · structured dataset</Caption>
    </>
  );
}

function ChartArt() {
  const bars = [
    { x: 112, h: 74 },
    { x: 158, h: 104 },
    { x: 204, h: 88 },
    { x: 250, h: 134 },
    { x: 296, h: 116 },
    { x: 342, h: 158 },
    { x: 388, h: 142 },
    { x: 434, h: 176 },
  ];
  const points = [
    [116, 250],
    [162, 228],
    [208, 238],
    [254, 206],
    [300, 196],
    [346, 168],
    [392, 158],
    [452, 136],
  ];
  return (
    <>
      <Base gridId="grid-chart" />

      {/* Main chart */}
      <g>
        <rect x="44" y="72" width="460" height="334" rx="12" fill={SHEET} stroke={RULE} />
        <text x="68" y="100" fill={INK} fontSize="11" fontFamily={sans} fontWeight="600" letterSpacing="1.2">
          APP STORE DATA / REGRESSION
        </text>
        <text x="480" y="100" textAnchor="end" fill={MUTED} fontSize="11" fontFamily={sans}>
          rating vs. size
        </text>
        <line x1="68" y1="112" x2="480" y2="112" stroke={RULE_SOFT} />

        {[164, 210, 256, 302, 348].map((y) => (
          <line key={y} x1="76" y1={y} x2="480" y2={y} stroke={RULE_SOFT} strokeDasharray="3 6" />
        ))}

        {bars.map((bar) => (
          <rect key={bar.x} x={bar.x} y={380 - bar.h} width="28" height={bar.h} rx="3" fill={FILL_MID} />
        ))}
        <rect x="434" y={380 - 176} width="28" height="176" rx="3" fill={ACCENT} opacity="0.82" />

        <polyline
          points={points.map(([x, y]) => `${x},${y}`).join(" ")}
          fill="none"
          stroke={INK}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {points.map(([x, y], index) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={index === points.length - 1 ? 5 : 3.5} fill={SHEET} stroke={index === points.length - 1 ? ACCENT : INK} strokeWidth="1.8" />
        ))}

        <line x1="76" y1="380" x2="480" y2="380" stroke={FILL_MID} />
        <g fill={MUTED} fontSize="10.5" fontFamily={sans}>
          <text x="126" y="398" textAnchor="middle">PRICE</text>
          <text x="218" y="398" textAnchor="middle">RATING</text>
          <text x="310" y="398" textAnchor="middle">REVIEWS</text>
          <text x="448" y="398" textAnchor="middle">SIZE</text>
        </g>
        <text x="68" y="434" fill={INK_SOFT} fontSize="11.5" fontFamily={sans}>
          Bars: drivers · Line: fitted trend
        </text>
      </g>

      {/* Side notes */}
      <g>
        <rect x="526" y="72" width="230" height="156" rx="12" fill={SHEET} stroke={RULE} />
        <text x="546" y="100" fill={INK_SOFT} fontSize="11" fontFamily={sans} fontWeight="600" letterSpacing="1.2">
          MODEL FIT
        </text>
        <path d="M548 190 C 590 184, 636 162, 734 128" stroke={ACCENT} strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M548 200 C 594 196, 656 178, 734 158" stroke={FILL_MID} strokeWidth="1.6" fill="none" strokeDasharray="4 5" />
        <circle cx="650" cy="152" r="4" fill={ACCENT} />
        <text x="546" y="216" fill={MUTED} fontSize="11" fontFamily={sans}>
          Regression and error checks
        </text>
      </g>

      <g>
        <rect x="526" y="250" width="230" height="156" rx="12" fill={SHEET} stroke={RULE} />
        <text x="546" y="278" fill={INK_SOFT} fontSize="11" fontFamily={sans} fontWeight="600" letterSpacing="1.2">
          DASHBOARD
        </text>
        {[
          { w: 156, y: 300, fill: INK, opacity: 0.85 },
          { w: 112, y: 322, fill: FILL_MID, opacity: 1 },
          { w: 134, y: 344, fill: FILL_MID, opacity: 1 },
          { w: 84, y: 366, fill: ACCENT, opacity: 0.8 },
        ].map((bar) => (
          <rect key={bar.y} x="546" y={bar.y} width={bar.w} height="9" rx="3" fill={bar.fill} opacity={bar.opacity} />
        ))}
        <text x="546" y="392" fill={MUTED} fontSize="11" fontFamily={sans}>
          Reported to a non-technical audience
        </text>
      </g>

      <Caption>Data preparation · regression · analytics communication</Caption>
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
