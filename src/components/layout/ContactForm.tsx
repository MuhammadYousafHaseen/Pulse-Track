"use client";

import { useState } from "react";
import { Mail, Send, CheckCircle2, Copy, Check, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { siteConfig } from "@/lib/site-config";

const TOPICS = [
  "General Support",
  "Account or Login Help",
  "Bug Report / Feedback",
  "Privacy & Data Request",
  "Business / Advertising Inquiry",
];

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setSuccessMessage("");

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError("Please fill in your name, email address, and message.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          topic,
          message: trimmedMessage,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        setError(
          result.message || "Could not send your message. Please try again."
        );
        return;
      }

      setSuccessMessage(
        result.message || "Your message has been sent successfully!"
      );
      setName("");
      setEmail("");
      setTopic(TOPICS[0]);
      setMessage("");
    } catch {
      setError("Network error. Please try again or email us directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="contact-name" className="text-gray-200">
            Your Name
          </Label>
          <Input
            id="contact-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            required
            disabled={isSubmitting}
            className="h-11 border-blue-500/20 bg-black/40 text-white placeholder:text-gray-500 focus-visible:ring-green-500"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="contact-email" className="text-gray-200">
            Email Address
          </Label>
          <Input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
            disabled={isSubmitting}
            className="h-11 border-blue-500/20 bg-black/40 text-white placeholder:text-gray-500 focus-visible:ring-green-500"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="contact-topic" className="text-gray-200">
          Topic
        </Label>
        <select
          id="contact-topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          disabled={isSubmitting}
          className="h-11 w-full rounded-md border border-blue-500/20 bg-black/40 px-3 text-sm text-white outline-none transition focus:border-green-500/60 focus:ring-2 focus:ring-green-500/30"
        >
          {TOPICS.map((item) => (
            <option key={item} value={item} className="bg-slate-950 text-white">
              {item}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="contact-message" className="text-gray-200">
          Message
        </Label>
        <textarea
          id="contact-message"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us how we can help..."
          required
          disabled={isSubmitting}
          className="w-full rounded-md border border-blue-500/20 bg-black/40 px-3 py-2.5 text-sm text-white placeholder:text-gray-500 outline-none transition focus:border-green-500/60 focus:ring-2 focus:ring-green-500/30"
        />
      </div>

      {error && (
        <p role="alert" className="text-sm text-red-400">
          {error}
        </p>
      )}

      {successMessage && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-2xl border border-green-500/30 bg-green-500/10 p-4 text-sm text-green-300"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          <p>{successMessage}</p>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <Button
          type="submit"
          disabled={isSubmitting}
          className="h-11 cursor-pointer rounded-full bg-linear-to-r from-blue-600 to-green-500 px-6 text-sm font-semibold text-white transition hover:opacity-90"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Sending...
            </>
          ) : (
            <>
              <Send className="mr-2 h-4 w-4" />
              Send Message
            </>
          )}
        </Button>

        <Button
          type="button"
          variant="outline"
          onClick={handleCopyEmail}
          className="h-11 cursor-pointer rounded-full border-blue-500/30 bg-white/5 px-5 text-sm text-gray-200 hover:bg-white/10 hover:text-white"
        >
          {copied ? (
            <>
              <Check className="mr-2 h-4 w-4 text-green-400" />
              Email Copied
            </>
          ) : (
            <>
              <Copy className="mr-2 h-4 w-4" />
              Copy Email Address
            </>
          )}
        </Button>

        <a
          href={`mailto:${siteConfig.email}`}
          className="inline-flex items-center gap-1.5 text-sm text-cyan-400 hover:underline"
        >
          <Mail className="h-4 w-4" />
          {siteConfig.email}
        </a>
      </div>
    </form>
  );
}