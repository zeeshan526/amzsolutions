"use client";

import Link from "next/link";
import { useId, useState } from "react";

import { submitToWeb3Forms } from "../_lib/web3forms";
import SuccessDialog, { type SuccessContent } from "./SuccessDialog";

/* The contact form inside the Contact Us band. Submits through web3forms; validation is
   shown inline once a field has been touched or the form is submitted. Styles live under
   .amz-form in globals.css. */

const BUILDING_TYPES = ["High-Rise Office", "Hospital / Healthcare", "Data Center", "School / Campus", "Multifamily", "Industrial", "Other"];
const MAX_MESSAGE = 1500;

export default function QuoteForm() {
  const id = useId();
  const [state, setState] = useState<"idle" | "sending">("idle");
  const [success, setSuccess] = useState<SuccessContent | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [invalid, setInvalid] = useState<Record<string, boolean>>({});
  const [count, setCount] = useState(0);

  const isValid = (el: HTMLInputElement | HTMLTextAreaElement) => el.checkValidity() && el.value.trim() !== "";
  const check = (el: HTMLInputElement | HTMLTextAreaElement) => {
    const ok = isValid(el);
    setInvalid((prev) => ({ ...prev, [el.name]: !ok }));
    return ok;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const required = Array.from(form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("[required]"));
    const bad = required.filter((el) => !check(el));
    if (bad.length) {
      bad[0].focus();
      return;
    }

    const data = new FormData(form);
    const showSuccess = () => {
      const email = String(data.get("email") ?? "");
      setSuccess({
        name: String(data.get("name") ?? ""),
        eyebrow: "Message Received",
        body: <>We&rsquo;ve got the details of what your building is doing. We&rsquo;ll reply to <b>{email}</b> with the questions we need answered before a visit.</>,
      });
    };
    // Honeypot: a real person never sees this field, so anything in it is a bot.
    // Report success so the bot doesn't learn it was caught.
    if (data.get("botcheck")) {
      showSuccess();
      return;
    }

    setState("sending");
    setError(null);
    const name = String(data.get("name") ?? "");
    const result = await submitToWeb3Forms({
      subject: `Website message from ${name || "the AMZ website"}`,
      from_name: "AMZ website",
      replyto: String(data.get("email") ?? ""),
      name,
      company: String(data.get("company") ?? ""),
      email: String(data.get("email") ?? ""),
      phone: String(data.get("phone") ?? ""),
      building_type: String(data.get("building_type") ?? ""),
      message: String(data.get("message") ?? ""),
    });

    if (result.ok) {
      setState("idle");
      showSuccess();
      form.reset();
      setCount(0);
    } else {
      setState("idle");
      setError(result.error);
    }
  };


  const fieldProps = (name: string) => ({
    name,
    "aria-invalid": invalid[name] || undefined,
    "aria-describedby": invalid[name] ? `${id}-${name}-err` : undefined,
    onBlur: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => { if (e.currentTarget.value) check(e.currentTarget); },
    onInput: (e: React.FormEvent<HTMLInputElement | HTMLTextAreaElement>) => { if (invalid[name]) check(e.currentTarget); },
  });

  return (
    <>
    <form className="amz-form" onSubmit={handleSubmit} noValidate>
      {/* Honeypot, hidden from people, tempting to bots. */}
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", width: 1, height: 1, opacity: 0, pointerEvents: "none" }} />

      <div className="amz-form__row">
        <div className={`amz-form__field${invalid.name ? " is-invalid" : ""}`}>
          <label className="amz-form__label" htmlFor={`${id}-name`}>Name</label>
          <input className="amz-form__input" id={`${id}-name`} autoComplete="name" required {...fieldProps("name")} />
          <span className="amz-form__err" id={`${id}-name-err`}>Enter your name.</span>
        </div>
        <div className="amz-form__field">
          <label className="amz-form__label" htmlFor={`${id}-company`}>Company <span className="amz-form__opt">optional</span></label>
          <input className="amz-form__input" id={`${id}-company`} name="company" autoComplete="organization" />
        </div>
      </div>

      <div className="amz-form__row">
        <div className={`amz-form__field${invalid.email ? " is-invalid" : ""}`}>
          <label className="amz-form__label" htmlFor={`${id}-email`}>Email</label>
          <input className="amz-form__input" id={`${id}-email`} type="email" autoComplete="email" placeholder="name@company.com" required {...fieldProps("email")} />
          <span className="amz-form__err" id={`${id}-email-err`}>Enter an email address like name@company.com.</span>
        </div>
        <div className="amz-form__field">
          <label className="amz-form__label" htmlFor={`${id}-phone`}>Phone <span className="amz-form__opt">optional</span></label>
          <input className="amz-form__input" id={`${id}-phone`} name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="(215) 555-0123" />
        </div>
      </div>

      <fieldset className="amz-form__chips">
        <legend>Building Type <span className="amz-form__opt">optional</span></legend>
        {BUILDING_TYPES.map((type) => (
          <label key={type} className="amz-chip">
            <input type="radio" name="building_type" value={type} />
            <span>{type}</span>
          </label>
        ))}
      </fieldset>

      <div className={`amz-form__field${invalid.message ? " is-invalid" : ""}`}>
        <label className="amz-form__label" htmlFor={`${id}-message`}>What Is the Building Doing?</label>
        <textarea
          className="amz-form__textarea"
          id={`${id}-message`}
          maxLength={MAX_MESSAGE}
          required
          placeholder="For example: the third-floor offices run warm every afternoon since the chiller was serviced in June."
          {...fieldProps("message")}
          onChange={(e) => setCount(e.currentTarget.value.length)}
        />
        <div className="amz-form__help">
          <span style={{ marginLeft: "auto" }}>{count} / {MAX_MESSAGE}</span>
        </div>
        <span className="amz-form__err" id={`${id}-message-err`}>Describe what the building is doing.</span>
      </div>

      {error && <p className="amz-form__alert" role="alert">{error}</p>}

      <div className="amz-form__actions">
        <button className="amz-form__btn" type="submit" disabled={state === "sending"}>
          {state === "sending" ? "Sending…" : "Send a Message"}
          {state !== "sending" && (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          )}
        </button>
        <p className="amz-form__note">
          Details are handled as described in our <Link href="/privacy">Privacy Policy</Link>.
        </p>
      </div>
    </form>
    <SuccessDialog content={success} onClose={() => setSuccess(null)} />
    </>
  );
}
