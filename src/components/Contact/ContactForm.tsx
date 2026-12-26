"use client";

import { useState } from "react";\nimport { sendGAEvent } from "@next/third-parties/google";
import ContactInput from "./ContactInput";

type SubmissionStatus = "idle" | "success" | "error";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<SubmissionStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm((current) => ({ ...current, [e.target.name]: e.target.value }));
    if (status !== "idle") setStatus("idle");
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (loading) return;

    setLoading(true);
    setStatus("idle");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await response.json().catch(() => null);

      if (!response.ok || !result?.success) {
        throw new Error(result?.error || "We could not submit your request. Please try again.");
      }

      sendGAEvent({ event: "generate_lead", form_name: "website_contact" });\n      setStatus("success");
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch (error) {
      setStatus("error");
      setErrorMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-busy={loading}
      className="space-y-6 rounded-2xl border border-white/10 bg-zinc-900/70 p-8 backdrop-blur"
    >
      <ContactInput
        label="Full Name"
        name="name"
        value={form.name}
        onChange={handleChange}
        placeholder="John Smith"
        required
        autoComplete="name"
        maxLength={150}
      />
      <ContactInput
        label="Email"
        name="email"
        type="email"
        value={form.email}
        onChange={handleChange}
        placeholder="john@email.com"
        required
        autoComplete="email"
        maxLength={320}
      />
      <ContactInput
        label="Phone (optional)"
        name="phone"
        type="tel"
        value={form.phone}
        onChange={handleChange}
        placeholder="+1 (555) 123-4567"
        autoComplete="tel"
        maxLength={80}
      />
      <ContactInput
        label="How can we help?"
        name="message"
        textarea
        value={form.message}
        onChange={handleChange}
        placeholder="Tell us about your trucking business, equipment and preferred lanes..."
        required
        maxLength={5000}
      />

      {status === "success" && (
        <div role="status" aria-live="polite" className="space-y-4 rounded-xl border border-green-500 bg-green-500/10 p-5">
          <p className="font-medium text-green-400">Thank you. Your request has been received.</p>
          <a
            href="https://calendly.com/contact-slatelanedispatch/free-dispatch-consultation"
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full rounded-xl bg-sky-500 py-3 text-center font-semibold text-white transition hover:bg-sky-400"
          >
            Schedule a consultation
          </a>
        </div>
      )}

      {status === "error" && (
        <div role="alert" aria-live="assertive" className="rounded-xl border border-red-500 bg-red-500/10 p-4 text-red-300">
          {errorMessage}
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-xl bg-sky-500 py-4 font-semibold text-white transition hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? "Sending request..." : "Send consultation request"}
      </button>
      <p className="text-xs leading-6 text-gray-400">
        Your details are used to respond to this enquiry. Please do not include sensitive financial or identity information.
      </p>
    </form>
  );
}
