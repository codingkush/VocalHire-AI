"use client";

import styles from "./landing.module.css";

// Lightweight adaptation of the React Bits Spotlight Card interaction.
export default function SpotlightCard({ as: Element = "div", children, className = "", ...props }) {
  function moveSpotlight(event) {
    if (event.pointerType === "touch") return;
    const card = event.currentTarget;
    const bounds = card.getBoundingClientRect();
    card.style.setProperty("--spot-x", `${event.clientX - bounds.left}px`);
    card.style.setProperty("--spot-y", `${event.clientY - bounds.top}px`);
  }

  return (
    <Element {...props} className={`${styles.spotlight} ${className}`} onPointerMove={moveSpotlight}>
      {children}
    </Element>
  );
}
