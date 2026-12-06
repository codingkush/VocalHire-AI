import Link from "next/link";
import { ArrowRight, AudioLines, ClipboardList, Github, Mic, SlidersHorizontal } from "lucide-react";
import { ModeToggle } from "@/components/ModeToggle";
import Contect from "./_components/Contect";
import PointerGlow from "./_components/PointerGlow";
import LandingHeadline from "./_components/LandingHeadline";
import SnowBackground from "./_components/SnowBackground";
import SpotlightCard from "./_components/SpotlightCard";
import styles from "./_components/landing.module.css";

export const metadata = {
  title: "VocalHire AI | Interview practice",
  description: "Practice role-specific interview questions aloud and get feedback on your answers.",
};

const steps = [
  { icon: SlidersHorizontal, title: "Choose your role", text: "Set the job title, skills, and experience level you want to practice for." },
  { icon: Mic, title: "Answer out loud", text: "Listen to each question and record your answer at your own pace." },
  { icon: ClipboardList, title: "Review your feedback", text: "See where your answer was clear and what to improve on your next attempt." },
];

const waveform = [13, 20, 12, 28, 39, 19, 43, 58, 33, 49, 70, 43, 82, 58, 36, 66, 88, 46, 71, 51, 30, 54, 66, 39, 50, 28, 38, 22, 29, 15, 20, 11];

export default function HomePage() {
  return (
    <div className={`vh-theme vh-snow-scene ${styles.landing}`} id="top">
      <SnowBackground viewportCoverage />
      <PointerGlow />
      <header className={styles.header}>
        <div className={styles.shell + " " + styles.headerRow}>
          <Link href="/" className={styles.brand}><span><AudioLines size={20} aria-hidden="true" /></span> VocalHire <em>AI</em></Link>
          <nav aria-label="Main navigation">
            <a className={styles.navSecondary} href="#how-it-works">How it works</a>
            <a className={styles.navSecondary} href="#contact">Contact</a>
            <Link href="/sign-in" className={styles.signIn}>Sign in <ArrowRight size={15} aria-hidden="true" /></Link>
            <ModeToggle />
          </nav>
        </div>
      </header>

      <main>
        <section className={styles.shell + " " + styles.hero} aria-labelledby="hero-heading">
          <div>
            <p className={styles.eyebrow}><span /> AI interview practice</p>
            <LandingHeadline />
            <p className={styles.intro}>Rehearse for the role you want with spoken mock interviews and feedback you can use on your next answer.</p>
            <div className={styles.actions}>
              <Link href="/dashboard" className={styles.primary}>Start practicing <ArrowRight size={18} aria-hidden="true" /></Link>
              <a href="#how-it-works" className={styles.secondary}>See how it works</a>
            </div>
          </div>

          <SpotlightCard className={styles.demo}>
            <div className={styles.demoHeader}>
              <span><AudioLines size={20} aria-hidden="true" /> Interview studio</span>
              <span className={styles.demoTag}>Session preview</span>
            </div>
            <div className={styles.question}>
              <p>Sample question</p>
              <h2>Tell me about a project you’re proud of.</h2>
            </div>
            <div className={styles.waveform} aria-hidden="true">
              {waveform.map((height, index) => <span key={index} style={{ "--bar-height": `${height}%` }} />)}
            </div>
            <div className={styles.demoFooter}><Mic size={17} aria-hidden="true" /> Voice practice</div>
          </SpotlightCard>
        </section>

        <section id="how-it-works" className={styles.process}>
          <div className={styles.shell}>
            <h2>How it works</h2>
            <div className={styles.steps}>
              {steps.map(({ icon: Icon, title, text }) => (
                <SpotlightCard className={styles.step} key={title}>
                  <div className={styles.stepIcon}><Icon size={20} aria-hidden="true" /></div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </section>

        <Contect />
      </main>

      <footer className={styles.footer}>
        <div className={styles.shell + " " + styles.footerRow}>
          <a href="#top">VocalHire AI</a>
          <a href="#contact">Contact</a>
          <a href="https://github.com/codingkush/VocalHire-AI"><Github size={16} aria-hidden="true" /> GitHub</a>
        </div>
      </footer>
    </div>
  );
}
