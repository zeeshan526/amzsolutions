"use client";

import { useId, useState } from "react";

import { submitToWeb3Forms } from "../_lib/web3forms";

/* Footer newsletter sign-up. Posts to the same Web3Forms inbox as the quote form,
   tagged in the subject so sign-ups are easy to separate from enquiries. Styles live
   under .amz-ft__form in globals.css. */

export default function NewsletterForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);
  const id = useId();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    if (data.get("botcheck")) {
      setState("sent");
      return;
    }

    const input = form.elements.namedItem("email") as HTMLInputElement;
    if (!input.checkValidity() || !input.value.trim()) {
      setError("Enter an email address like name@company.com.");
      input.focus();
      return;
    }

    const email = String(data.get("email") ?? "");
    setState("sending");
    setError(null);

    const result = await submitToWeb3Forms({
      subject: "Newsletter sign-up",
      from_name: "AMZ website",
      replyto: email,
      email,
      message: `Newsletter sign-up from the website footer: ${email}`,
    });

    if (result.ok) {
      setState("sent");
      form.reset();
    } else {
      setState("idle");
      setError(result.error);
    }
  };

  return (
    <>
      <form className="amz-ft__form" onSubmit={handleSubmit} noValidate>
        <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", width: 1, height: 1, opacity: 0, pointerEvents: "none" }} />
        <label htmlFor={id} style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>
          Email address
        </label>
        <input id={id} name="email" type="email" required autoComplete="email" placeholder="Your email address" aria-invalid={error ? true : undefined} />
        <button type="submit" disabled={state === "sending"}>
          {state === "sending" ? "Sending…" : "Subscribe"}
        </button>
      </form>
      <p className={`amz-ft__newsmsg${error ? " is-error" : ""}`} role="status" aria-live="polite">
        {error ?? (state === "sent" ? "Subscribed. Watch your inbox for the next issue." : "")}
      </p>
    </>
  );
}
