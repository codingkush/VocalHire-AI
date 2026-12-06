"use client";

import dynamic from "next/dynamic";
import { useTheme } from "next-themes";

const Particles = dynamic(() => import("./react-bits/Particles"), { ssr: false });

export default function SnowBackground({ viewportCoverage = false, maxFrameRate }) {
  const { resolvedTheme } = useTheme();
  const dark = resolvedTheme === "dark";
  return (
    <div className="vh-snow" aria-hidden="true">
      <Particles viewportCoverage={viewportCoverage} maxFrameRate={maxFrameRate} particleCount={maxFrameRate ? 120 : 240} drift="down" driftSpeed={0.32} speed={0.05}
        particleColors={dark ? ["#f0f4ff", "#d1dcf3"] : ["#9c8169", "#ad9780"]}
        particleBaseSize={3} sizeRandomness={0} particleSpread={7} lightMode={!dark}
        moveParticlesOnHover={false} disableRotation clickBurst={false} pixelRatio={1}
        alphaParticles opacity={0.55} glow={0.1} twinkle={0} />
    </div>
  );
}
