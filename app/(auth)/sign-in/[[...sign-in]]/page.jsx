import { SignIn } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function Page() {
  if ((await auth()).userId) redirect("/dashboard");
  return <SignIn fallbackRedirectUrl="/dashboard" appearance={{ elements: { card: "vh-clerk-card", formButtonPrimary: "vh-clerk-primary", headerTitle: "vh-clerk-title", headerSubtitle: "vh-clerk-muted", formFieldLabel: "vh-clerk-label", formFieldInput: "vh-clerk-field", socialButtonsBlockButton: "vh-clerk-social", socialButtonsBlockButtonText: "vh-clerk-label", footer: "vh-clerk-footer", footerActionText: "vh-clerk-muted", footerActionLink: "vh-clerk-link" } }} />;
}
