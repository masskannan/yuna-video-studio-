import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FxMode } from "./core/FxRegistry";
import { AudioWaveformGlow } from "./audio/AudioReactive";
import { BokehBackdrop } from "./motion/ParticlesAndBlur";
import { SceneTransition } from "./transitions/SceneTransition";
import { SpeedLinesOverlay } from "./motion/SpeedLinesAndMask";
import { CursorRipple } from "./ui/UiExtendedPack";
import { CardRain40, NeonTopicRow, BusLoadBalancer, HotelMenuCard, PaymentStampCard } from "./MetaphorWidgets";

export const FxLayer: React.FC<{fxMode?: FxMode; scenes?: any[]; mode?: string}> = ({fxMode = "SAFE", scenes = [], mode = "cartoon"}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  if (fxMode === "SAFE") return null;
  const count = Math.max(1, scenes.length || 1);
  const seg = Math.max(1, Math.floor(durationInFrames / count));
  const idx = Math.min(count - 1, Math.floor(frame / seg));
  const segStart = idx * seg;
  const segEnd = (idx + 1) * seg;
  const fadeOut = interpolate(frame, [Math.max(segStart, segEnd - 8), segEnd], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const cur = scenes[idx] || {};
  const title = String(cur.heading || "YUNA Studio");
  const metaphor = String(cur.metaphor || "");
  const topics = Array.isArray(cur.topics) && cur.topics.length ? cur.topics : undefined;
  const items = Array.isArray(cur.metaphor_items) && cur.metaphor_items.length ? cur.metaphor_items : topics;
  const on = { enabled: true };

  const renderMetaphor = () => {
    if (metaphor === "card_rain") return <CardRain40 title={title.slice(0, 24)} />;
    if (metaphor === "bus_balancer") return mode === "cartoon" ? <NeonTopicRow topics={topics} /> : <BusLoadBalancer title={title} items={items} />;
    if (metaphor === "hotel_menu") return <HotelMenuCard title={title} items={items} />;
    if (metaphor === "payment_stamp") return <PaymentStampCard title={title} items={items} />;
    return <NeonTopicRow topics={topics} />;
  };

  return (
    <>
      <BokehBackdrop config={on} fxMode={fxMode} />
      <AudioWaveformGlow config={on} fxMode={fxMode} />
      <SceneTransition config={on} fxMode={fxMode} startFrame={segStart} durationFrames={10} kind={idx % 2 === 0 ? "wipe" : "slide"} />
      {frame >= 90 ? <div style={{ opacity: fadeOut * interpolate(frame, [90, 102], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>{renderMetaphor()}</div> : null}
      {idx === 0 ? <SpeedLinesOverlay config={on} fxMode={fxMode} /> : (mode !== "cartoon" ? <CursorRipple config={on} fxMode={fxMode} x={0.72} y={0.34} /> : null)}
    </>
  );
};
