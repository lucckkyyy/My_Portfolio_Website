import { useState, type FormEvent } from "react";
import { useNavigate } from "@tanstack/react-router";
import { contact } from "@/data/portfolio";

export function ContactForm() {
  const navigate = useNavigate();
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch(contact.formspree, {
        method: "POST",
        body: new FormData(e.currentTarget),
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error(String(res.status));
      await navigate({ to: "/thank-you" });
    } catch {
      setStatus("error");
    }
  }

  const field =
    "w-full rounded-lg border border-input bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-hidden transition-colors focus:border-primary";

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4">
      <input type="text" name="_gotcha" className="hidden" tabIndex={-1} autoComplete="off" />
      <label className="sr-only" htmlFor="name">Your name</label>
      <input id="name" name="name" required placeholder="Your name" className={field} />
      <label className="sr-only" htmlFor="email">Your email</label>
      <input id="email" type="email" name="_replyto" required placeholder="Your email" className={field} />
      <label className="sr-only" htmlFor="message">Your message</label>
      <textarea id="message" name="message" required rows={5} placeholder="Your message" className={field} />
      <button
        type="submit"
        disabled={status === "sending"}
        className="btn-fill self-start rounded-full px-6 py-2.5 text-sm font-medium disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
      {status === "error" && (
        <p className="text-sm text-destructive">That didn't go through. Please try again or email me directly.</p>
      )}
    </form>
  );
}
