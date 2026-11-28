import React from "react";

type StickProps = {
  name: string;
  frame: number;
  active: boolean;
  accent: string;
  mouth: string;
  lookDir?: number;
  action?: string;
  colorIdx?: number;
};

const STICK_COLORS = ["#0284C7", "#DC2626", "#16A34A", "#9333EA"];

export const StickmanRig: React.FC<StickProps> = ({
  name,
  frame,
  active,
  accent,
  mouth,
  lookDir = 1,
  action = "",
  colorIdx = 0,
}) => {
  const ink = "#0F172A";
  const band = STICK_COLORS[colorIdx % STICK_COLORS.length];
  const blink = frame % 96 < 4;
  const bounce = active ? Math.abs(Math.sin(frame * 0.22)) * 6 : Math.sin(frame * 0.08) * 2;
  const isWalk = /walk|jog|run/i.test(action);
  const isPoint = /point|explain/i.test(action);
  const isPump = /happy|pump|wave/i.test(action);
  const isShock = /shock|confus|angry/i.test(action);

  const legSwing = isWalk ? Math.sin(frame * 0.35) * 24 : 0;
  const armR_x = isPoint ? 215 : isPump ? 198 : active ? 186 + Math.sin(frame * 0.25) * 16 : 168;
  const armR_y = isPoint ? 112 : isPump ? 78 + Math.sin(frame * 0.3) * 14 : active ? 148 + Math.cos(frame * 0.25) * 14 : 185;
  const armL_x = isShock ? 72 : active ? 74 + Math.cos(frame * 0.2) * 10 : 92;
  const armL_y = isShock ? 95 : active ? 156 + Math.sin(frame * 0.2) * 10 : 185;

  const mouthOpen = active && mouth !== "X" && mouth !== "A";
  const mRx = mouth === "E" || mouth === "H" ? 7 : 10;
  const mRy = mouth === "D" ? 8 : mouth === "C" || mouth === "G" ? 6 : mouthOpen ? 4 : 1.5;

  return (
    <div style={{ position: "relative", width: 260, height: 320, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
      <svg width="260" height="320" viewBox="0 0 260 320" style={{ transform: `scaleX(${lookDir < 0 ? -1 : 1})`, overflow: "visible" }}>
        {/* Ground shadow directly on floor y=290 */}
        <ellipse cx="130" cy="292" rx="46" ry="7" fill="rgba(15,23,42,0.16)" />

        {/* Legs firmly locked at y=290 */}
        <line x1="130" y1={212 - bounce} x2={104 + legSwing} y2="290" stroke={ink} strokeWidth="8" strokeLinecap="round" />
        <line x1="130" y1={212 - bounce} x2={156 - legSwing} y2="290" stroke={ink} strokeWidth="8" strokeLinecap="round" />
        <line x1={104 + legSwing} y1="290" x2={92 + legSwing} y2="290" stroke={ink} strokeWidth="8" strokeLinecap="round" />
        <line x1={156 - legSwing} y1="290" x2={168 - legSwing} y2="290" stroke={ink} strokeWidth="8" strokeLinecap="round" />

        {/* Torso */}
        <line x1="130" y1={122 - bounce} x2="130" y2={212 - bounce} stroke={ink} strokeWidth="9" strokeLinecap="round" />

        {/* Arms */}
        <polyline points={`130,${142 - bounce} ${102},${162 - bounce} ${armL_x},${armL_y - bounce}`} fill="none" stroke={ink} strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" />
        <polyline points={`130,${142 - bounce} ${160},${154 - bounce} ${armR_x},${armR_y - bounce}`} fill="none" stroke={ink} strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" />

        {/* Head */}
        <circle cx="130" cy={84 - bounce} r="36" fill="#FFFFFF" stroke={ink} strokeWidth="7" />
        {/* Speaker color headband */}
        <path d={`M 96 ${73 - bounce} Q 130 ${62 - bounce} 164 ${73 - bounce}`} fill="none" stroke={band} strokeWidth="9" strokeLinecap="round" />

        {/* Eyes */}
        {blink ? (
          <>
            <line x1="112" y1={84 - bounce} x2="122" y2={84 - bounce} stroke={ink} strokeWidth="4" strokeLinecap="round" />
            <line x1="138" y1={84 - bounce} x2="148" y2={84 - bounce} stroke={ink} strokeWidth="4" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx="117" cy={84 - bounce} r="4.5" fill={ink} />
            <circle cx="143" cy={84 - bounce} r="4.5" fill={ink} />
          </>
        )}

        {/* Mouth (Rhubarb 9-viseme sync) */}
        {mouthOpen ? (
          <ellipse cx="130" cy={102 - bounce} rx={mRx} ry={mRy} fill="#991B1B" stroke={ink} strokeWidth="3" />
        ) : (
          <path d={`M 121 ${102 - bounce} Q 130 ${106 - bounce} 139 ${102 - bounce}`} fill="none" stroke={ink} strokeWidth="4" strokeLinecap="round" />
        )}

        {/* Anime expression icon */}
        {isShock && (
          <text x="174" y={54 - bounce} fontSize="34" fontWeight="900" fill="#DC2626">!</text>
        )}
      </svg>
      <div style={{ position: "absolute", bottom: -4, padding: "2px 12px", borderRadius: 999, backgroundColor: active ? band : "#E2E8F0", color: active ? "#FFFFFF" : "#334155", fontSize: 15, fontWeight: 800, border: `2px solid ${active ? accent : "#94A3B8"}` }}>
        {name.toUpperCase()}
      </div>
    </div>
  );
};
