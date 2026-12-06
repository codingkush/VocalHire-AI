"use client";

import { useState } from "react";
import { ArrowRight, Mail } from "lucide-react";
import { submitContact } from "./submitContact";

export default function Contact() {
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState("");

  async function send(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setPending(true);
    setStatus("");
    try {
      const saved = await submitContact(data.get("name"), data.get("email"), data.get("message"));
      if (!saved) {
        setStatus("Check your name, email, and message, then try again.");
        return;
      }
      form.reset();
      setStatus("Thanks. Your message has been sent.");
    } catch {
      setStatus("We couldn’t send your message. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <section id="contact" className="vh-contact" aria-labelledby="contact-title">
      <div>
        <div className="vh-icon"><Mail size={21} aria-hidden /></div>
        <h2 id="contact-title">Get in touch.</h2>
        <p>Have a question about VocalHire or an idea for making practice better? Send us a note.</p>
      </div>
      <form onSubmit={send}>
        <div className="vh-contact-fields">
          <label>Name<input name="name" autoComplete="name" maxLength={200} required /></label>
          <label>Email<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
        </div>
        <label>Message<textarea name="message" rows={4} maxLength={10000} required /></label>
        <div className="vh-contact-submit">
          <button type="submit" className="vh-button" disabled={pending}>{pending ? "Sending…" : "Send message"} <ArrowRight size={17} aria-hidden /></button>
          <p role="status">{status}</p>
        </div>
      </form>
    </section>
  );
}
