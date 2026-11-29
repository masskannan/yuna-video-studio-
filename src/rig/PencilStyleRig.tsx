import React from "react";

export type PencilPose = "stance" | "dash" | "kick" | "punch" | "talk";
export type PencilExpr = "angry" | "smirk" | "shock" | "battle_cry";

type Props = {
  name: string;
  frame: number;
  active: boolean;
  accent: string;
  mouth: string;
  lookDir?: number;
  action?: string;
  pose?: PencilPose;
  expr?: PencilExpr;
};

export const PencilStyleRig: React.FC<Props> = ({
  name,
  frame,
  active,
  accent,
  mouth,
  lookDir = 1,
  action = "",
  pose,
  expr,
}) => {
  const gDark = "#1E293B";
  const gMid = "#475569";
  const gLight = "#94A3B8";

  // Auto-select pose & expression from action string if not explicitly passed
  const p: PencilPose = pose || (
    /kick/i.test(action) ? "kick" :
    /punch|fight|hit/i.test(action) ? "punch" :
    /dash|run|walk|jog/i.test(action) ? "dash" :
    /stance|ready|guard/i.test(action) ? "stance" : "talk"
  );
  const ex: PencilExpr = expr || (
    /shock/i.test(action) ? "shock" :
    /cry|punch|kick/i.test(action) ? "battle_cry" :
    /smirk|happy/i.test(action) ? "smirk" : "angry"
  );

  const blink = frame % 92 < 4;
  const breath = Math.sin(frame * 0.16) * 3;
  const cycle = Math.sin(frame * 0.42);
  const punchPulse = p === "punch" ? Math.max(0, Math.sin(frame * 0.32)) : 0;
  const kickPulse = p === "kick" ? Math.max(0, Math.sin(frame * 0.28)) : 0;
  const jumpY = p === "kick" ? kickPulse * 42 : p === "dash" ? Math.abs(cycle) * 10 : 0;

  // Hip & Shoulder anchors (Feet locked at y = 290 when grounded)
  const hipX = p === "punch" ? 118 + punchPulse * 14 : 126;
  const hipY = 204 - jumpY - breath * 0.4;
  const shX = p === "dash" ? hipX + 16 : p === "punch" ? hipX + 12 + punchPulse * 10 : hipX + 4;
  const shY = 132 - jumpY - breath;
  const headX = shX + (p === "dash" ? 8 : 2);
  const headY = shY - 44;

  // Legs
  const lFootX = p === "dash" ? hipX - 28 + cycle * 32 : p === "kick" ? hipX - 22 : p === "punch" ? hipX - 36 : hipX - 24;
  const lFootY = p === "dash" ? 290 - Math.max(0, -cycle) * 26 : p === "kick" ? 290 - kickPulse * 24 : 290;
  const lKneeX = (hipX + lFootX) / 2 - 6;
  const lKneeY = (hipY + lFootY) / 2 - (p === "dash" ? 12 : 4);

  const rFootX = p === "dash" ? hipX + 28 - cycle * 32 : p === "kick" ? hipX + 42 + kickPulse * 46 : p === "punch" ? hipX + 34 : hipX + 24;
  const rFootY = p === "dash" ? 290 - Math.max(0, cycle) * 26 : p === "kick" ? 240 - kickPulse * 88 : 290;
  const rKneeX = p === "kick" ? (hipX + rFootX) / 2 + 4 : (hipX + rFootX) / 2 + 8;
  const rKneeY = p === "kick" ? (hipY + rFootY) / 2 - 10 : (hipY + rFootY) / 2 - 6;

  // Arms
  const lHandX = p === "stance" ? shX + 32 : p === "punch" ? shX - 18 : p === "kick" ? shX - 34 : shX - 24 + cycle * 18;
  const lHandY = p === "stance" ? shY + 14 : p === "punch" ? shY + 26 : p === "kick" ? shY + 10 : shY + 28;
  const rHandX = p === "punch" ? shX + 54 + punchPulse * 48 : p === "stance" ? shX + 16 : p === "kick" ? shX + 42 : shX + 28 - cycle * 18;
  const rHandY = p === "punch" ? shY + 2 : p === "stance" ? shY + 26 : p === "kick" ? shY - 12 : shY + (active ? 10 + Math.sin(frame * 0.25) * 14 : 28);

  const mouthOpen = active && mouth !== "X" && mouth !== "A";
  const mRy = ex === "battle_cry" ? 10 : mouth === "D" ? 8 : mouthOpen ? 5 : 2;

  // Helper for dual-stroke hand-drawn pencil line
  const PencilLine = (x1: number, y1: number, x2: number, y2: number, w = 8) => (
    <>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={gLight} strokeWidth={w + 2} strokeLinecap="round" opacity={0.55} />
      <line x1={x1 - 0.8} y1={y1 + 0.6} x2={x2 + 0.8} y2={y2 - 0.6} stroke={gDark} strokeWidth={w - 1.5} strokeLinecap="round" />
    </>
  );

  return (
    <div style={{ position: "relative", width: 290, height: 330, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
      <svg width="290" height="330" viewBox="0 0 290 330" style={{ transform: `scaleX(${lookDir < 0 ? -1 : 1})`, overflow: "visible" }}>
        <defs>
          <radialGradient id="pencilShade" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="72%" stopColor="#F1F5F9" />
            <stop offset="100%" stopColor="#CBD5E1" />
          </radialGradient>
        </defs>

        {/* Pencil hatch ground shadow */}
        <ellipse cx={hipX} cy="293" rx={p === "kick" ? 36 : 52} ry="7" fill="rgba(30,41,59,0.22)" />

        {/* Dash speed lines */}
        {p === "dash" && (
          <g stroke={gMid} strokeWidth="2.5" strokeLinecap="round" opacity={0.7}>
            <line x1={shX - 75} y1={shY - 10} x2={shX - 35} y2={shY - 10} />
            <line x1={hipX - 85} y1={hipY - 15} x2={hipX - 38} y2={hipY - 15} />
            <line x1={hipX - 65} y1={275} x2={hipX - 25} y2={275} />
          </g>
        )}

        {/* Flying Kick motion arc */}
        {p === "kick" && kickPulse > 0.35 && (
          <path d={`M ${hipX + 20} ${270} Q ${hipX + 85} ${220} ${rFootX + 8} ${rFootY}`} fill="none" stroke={gMid} strokeWidth="2.5" strokeDasharray="6 5" />
        )}

        {/* Legs */}
        {PencilLine(hipX, hipY, lKneeX, lKneeY, 8)}
        {PencilLine(lKneeX, lKneeY, lFootX, lFootY, 7.5)}
        {PencilLine(lFootX, lFootY, lFootX + 12, lFootY, 7)}

        {PencilLine(hipX, hipY, rKneeX, rKneeY, 8)}
        {PencilLine(rKneeX, rKneeY, rFootX, rFootY, 7.5)}
        {PencilLine(rFootX, rFootY, rFootX + 12, rFootY, 7)}

        {/* Torso */}
        {PencilLine(hipX, hipY, shX, shY, 9.5)}

        {/* Back Arm */}
        {PencilLine(shX, shY + 6, (shX + lHandX) / 2 - 4, (shY + lHandY) / 2 + 8, 7)}
        {PencilLine((shX + lHandX) / 2 - 4, (shY + lHandY) / 2 + 8, lHandX, lHandY, 6.5)}
        <circle cx={lHandX} cy={lHandY} r="7.5" fill="#FFFFFF" stroke={gDark} strokeWidth="3.5" />

        {/* Front Arm */}
        {PencilLine(shX, shY + 6, (shX + rHandX) / 2 + 4, (shY + rHandY) / 2 + 6, 7)}
        {PencilLine((shX + rHandX) / 2 + 4, (shY + rHandY) / 2 + 6, rHandX, rHandY, 6.5)}
        <circle cx={rHandX} cy={rHandY} r="8" fill="#FFFFFF" stroke={gDark} strokeWidth="3.5" />

        {/* Power Punch Impact Starburst */}
        {p === "punch" && punchPulse > 0.65 && (
          <g transform={`translate(${rHandX + 16}, ${rHandY})`} stroke={gDark} strokeWidth="2.5" strokeLinecap="round">
            <line x1="0" y1="-22" x2="8" y2="-38" />
            <line x1="14" y1="-10" x2="32" y2="-18" />
            <line x1="16" y1="6" x2="34" y2="12" />
            <line x1="2" y1="20" x2="10" y2="34" />
          </g>
        )}

        {/* Head (Dual sketchy outline + graphite shading) */}
        <circle cx={headX} cy={headY} r="36" fill="url(#pencilShade)" stroke={gLight} strokeWidth="6" />
        <circle cx={headX - 0.8} cy={headY + 0.6} r="35.5" fill="none" stroke={gDark} strokeWidth="4" />

        {/* Eyes & Fierce Sketch Eyebrows */}
        {blink ? (
          <>
            <line x1={headX - 18} y1={headY - 2} x2={headX - 6} y2={headY - 2} stroke={gDark} strokeWidth="3.5" strokeLinecap="round" />
            <line x1={headX + 6} y1={headY - 2} x2={headX + 18} y2={headY - 2} stroke={gDark} strokeWidth="3.5" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx={headX - 11} cy={headY - 2} r={ex === "shock" ? 6.5 : 4.5} fill={ex === "shock" ? "#FFFFFF" : gDark} stroke={gDark} strokeWidth="2.5" />
            <circle cx={headX + 12} cy={headY - 2} r={ex === "shock" ? 6.5 : 4.5} fill={ex === "shock" ? "#FFFFFF" : gDark} stroke={gDark} strokeWidth="2.5" />
            {ex === "shock" && (
              <>
                <circle cx={headX - 11} cy={headY - 2} r="2" fill={gDark} />
                <circle cx={headX + 12} cy={headY - 2} r="2" fill={gDark} />
              </>
            )}
          </>
        )}

        {/* Angled Expressive Eyebrows */}
        {ex === "angry" || ex === "battle_cry" ? (
          <>
            <line x1={headX - 20} y1={headY - 15} x2={headX - 4} y2={headY - 9} stroke={gDark} strokeWidth="4.2" strokeLinecap="round" />
            <line x1={headX + 21} y1={headY - 15} x2={headX + 5} y2={headY - 9} stroke={gDark} strokeWidth="4.2" strokeLinecap="round" />
          </>
        ) : (
          <>
            <path d={`M ${headX - 19} ${headY - 12} Q ${headX - 11} ${headY - 17} ${headX - 4} ${headY - 12}`} fill="none" stroke={gDark} strokeWidth="3.5" strokeLinecap="round" />
            <path d={`M ${headX + 5} ${headY - 12} Q ${headX + 13} ${headY - 19} ${headX + 21} ${headY - 11}`} fill="none" stroke={gDark} strokeWidth="3.5" strokeLinecap="round" />
          </>
        )}

        {/* Mouth (Battle cry / Rhubarb Lip Sync / Smirk) */}
        {mouthOpen || ex === "battle_cry" ? (
          <ellipse cx={headX + 2} cy={headY + 15} rx={ex === "battle_cry" ? 12 : 9} ry={mRy} fill="#334155" stroke={gDark} strokeWidth="2.8" />
        ) : (
          <path d={`M ${headX - 8} ${headY + 15} Q ${headX + 3} ${headY + 19} ${headX + 13} ${headY + 13}`} fill="none" stroke={gDark} strokeWidth="3.5" strokeLinecap="round" />
        )}
      </svg>

      <div style={{ position: "absolute", bottom: -4, padding: "2px 12px", borderRadius: 999, backgroundColor: active ? "#1E293B" : "#E2E8F0", color: active ? "#FFFFFF" : "#334155", fontSize: 15, fontWeight: 800, border: `2px solid ${active ? accent : "#94A3B8"}` }}>
        {name.toUpperCase()}
      </div>
    </div>
  );
};
