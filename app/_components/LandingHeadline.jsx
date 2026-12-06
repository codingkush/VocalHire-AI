"use client";

import { useRef } from "react";
import { useTheme } from "next-themes";
import ClickSpark from "./react-bits/ClickSpark";
import styles from "./landing.module.css";

const firstLine = "Practice out loud.";
const secondLine = "Interview with confidence.";

function HeadlineLetters({ text }) {
  return Array.from(text, (letter, index) => letter === " " ? letter : (
    <span key={index} data-headline-letter className={styles.headlineLetter}>{letter}</span>
  ));
}

export default function LandingHeadline() {
  const { resolvedTheme } = useTheme();
  const animation = useRef(null);
  const accentLine = useRef(null);

  function animateHeadline(event) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.getSelection()?.toString()) return;
    const line = event.target.closest("[data-headline-line]") || accentLine.current;
    animation.current?.cancel();
    animation.current = line.animate(
      [{ transform: "translateY(0)" }, { transform: "translateY(-5px)" }, { transform: "translateY(0)" }],
      { duration: 360, easing: "cubic-bezier(.2,.7,.3,1)" }
    );
  }

  return (
    <ClickSpark className={styles.headlineSpark} sparkColor={resolvedTheme === "dark" ? "#e7ae8c" : "#8c472c"}
      sparkSize={6} sparkRadius={27} sparkCount={7} sparkWidth={1.5} duration={390}>
      <h1 id="hero-heading">
        <button type="button" className={styles.headlineButton} onClick={animateHeadline} aria-label={firstLine + " " + secondLine}>
          <span data-headline-line aria-hidden="true"><HeadlineLetters text={firstLine} /></span><br />
          <em data-headline-line ref={accentLine} aria-hidden="true"><HeadlineLetters text={secondLine} /></em>
        </button>
      </h1>
    </ClickSpark>
  );
}
