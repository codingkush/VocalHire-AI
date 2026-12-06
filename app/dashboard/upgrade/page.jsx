import { ArrowUpRight, CalendarDays, Check } from "lucide-react";
import SpotlightCard from "@/app/_components/SpotlightCard";
import PricingPlan from "../_components/PricingPlan";

const cycle = { Monthly: "month", Yearly: "year" };
const features = ["10 users", "2 GB of storage", "Email support", "Help center access"];

export default function Plans() {
  return (
    <main>
      <header className="vh-hero-panel vh-workspace-hero">
        <div><h1 className="vh-title">Plans</h1><p className="vh-muted">Compare monthly and yearly billing options.</p></div>
      </header>
      <div className="vh-plan-grid">
        {PricingPlan.map(plan => (
          <SpotlightCard as="article" data-tour="plan-card" className="vh-panel vh-plan" key={plan.duration}>
            <span className="vh-icon"><CalendarDays size={21} aria-hidden /></span>
            <h2 className="vh-section-title">{plan.duration}</h2>
            <p><strong className="vh-plan-price">${plan.price.toFixed(2)}</strong><span className="vh-muted"> / {cycle[plan.duration]}</span></p>
            <ul>
              {features.map(feature => <li key={feature}><Check size={17} aria-hidden /> {feature}</li>)}
            </ul>
            <a className="vh-secondary" href={plan.link} target="_blank" rel="noopener noreferrer">Open test checkout <ArrowUpRight size={15} aria-hidden /></a>
          </SpotlightCard>
        ))}
      </div>
    </main>
  );
}
