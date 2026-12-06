"use client";

import { useEffect, useRef } from "react";
import styles from "./landing.module.css";

export default function PointerGlow() {
  const glowRef = useRef(null);

  useEffect(() => {
    const glow = glowRef.current;
    const viewport = document.documentElement;
    const canGlow = window.matchMedia("(any-hover: hover) and (prefers-reduced-motion: no-preference)");

    function moveGlow(event) {
      if (event.pointerType !== "mouse" || !canGlow.matches) return;

      glow.style.setProperty("--pointer-x", event.clientX + "px");
      glow.style.setProperty("--pointer-y", event.clientY + "px");
      glow.dataset.active = "true";
    }

    function hideGlow() {
      delete glow.dataset.active;
    }

    window.addEventListener("pointermove", moveGlow, { passive: true });
    viewport.addEventListener("pointerleave", hideGlow);
    window.addEventListener("pointercancel", hideGlow);
    window.addEventListener("blur", hideGlow);
    canGlow.addEventListener("change", hideGlow);

    return () => {
      window.removeEventListener("pointermove", moveGlow);
      viewport.removeEventListener("pointerleave", hideGlow);
      window.removeEventListener("pointercancel", hideGlow);
      window.removeEventListener("blur", hideGlow);
      canGlow.removeEventListener("change", hideGlow);
    };
  }, []);

  return <div className={styles.pointerGlow} data-pointer-glow ref={glowRef} aria-hidden="true" />;
}
