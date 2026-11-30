/* Animated backdrop shared by the blue bands (Contact Us and the inner-page mastheads):
   a faint blueprint grid and airflow lines with light streaks travelling along them.
   Purely decorative; the parent must be position: relative with overflow hidden, and its
   content needs position: relative to sit above. Styles live under .amz-bp in globals.css. */

const FLOW_PATHS = [
  { d: "M-20 120 C 240 70, 520 190, 820 130 S 1300 90, 1460 150", delay: "0s", warm: false },
  { d: "M-20 260 C 200 310, 460 220, 760 270 S 1240 320, 1460 250", delay: "-5s", warm: true },
  { d: "M-20 420 C 260 380, 560 470, 880 410 S 1300 380, 1460 440", delay: "-9s", warm: false },
  { d: "M-20 580 C 300 630, 600 540, 920 600 S 1320 640, 1460 570", delay: "-3s", warm: false },
  { d: "M-20 740 C 260 700, 620 790, 980 730 S 1360 700, 1460 760", delay: "-12s", warm: true },
];

/** `edges` keeps the airflow lines to the top and bottom edges only, for compact cards
 *  where text and buttons fill the middle. */
/* Compact cards: two lines hugging the top and bottom edges so they stay visible in a short
   box without reaching the copy in the middle. */
const EDGE_PATHS = [
  { d: "M-20 50 C 300 20, 640 90, 980 45 S 1360 25, 1460 60", delay: "0s", warm: false },
  { d: "M-20 815 C 280 845, 620 785, 960 825 S 1360 845, 1460 805", delay: "-7s", warm: true },
];

export default function BlueprintBackdrop({ edges = false }: { edges?: boolean }) {
  const paths = edges ? EDGE_PATHS : FLOW_PATHS;
  return (
    <div className={`amz-bp-bg${edges ? " amz-bp-bg--edges" : ""}`} aria-hidden="true">
      <div className="amz-bp-grid" />
      <svg className="amz-bp-flow" viewBox="0 0 1440 860" preserveAspectRatio="none">
        {paths.map((p) => <path key={`b${p.d}`} className="base" d={p.d} />)}
        {paths.map((p) => <path key={`s${p.d}`} className={`streak${p.warm ? " warm" : ""}`} d={p.d} style={{ animationDelay: p.delay }} />)}
      </svg>
    </div>
  );
}
