import Link from "next/link";
import { AudioLines, ArrowLeft } from "lucide-react";
import { ModeToggle } from "@/components/ModeToggle";

export default function AuthLayout({ children }) {
  return (
    <main className="vh-theme vh-auth">
      <header className="vh-auth-header">
        <Link className="vh-wordmark" href="/"><span className="vh-icon"><AudioLines size={20} aria-hidden /></span> VocalHire <em>AI</em></Link>
        <ModeToggle />
      </header>
      <div className="vh-auth-grid">
        <div className="vh-auth-intro">
          <Link href="/" className="vh-back"><ArrowLeft size={16} aria-hidden /> Home</Link>
          <h1>Find your voice.<br /><em>One answer at a time.</em></h1>
          <p>Practice speaking about your work and get feedback you can put to use on your next attempt.</p>
        </div>
        <div className="vh-auth-form">{children}</div>
      </div>
    </main>
  );
}
