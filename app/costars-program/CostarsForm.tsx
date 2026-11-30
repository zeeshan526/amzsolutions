"use client";

import Link from "next/link";
import { useState } from "react";

import SuccessDialog, { type SuccessContent } from "../_components/SuccessDialog";
import { submitFormDataToWeb3Forms } from "../_lib/web3forms";

/* COSTARS enquiry form in the page hero: product or service, project notes, contact details
   and an optional attachment (drawings or photos, up to 10 MB). Validation shows inline once a
   field is touched or the form is submitted; it sends through Web3Forms with the file.
   Styles live under .amz-cs in globals.css. */

const GROUPS: { label: string; options: string[] }[] = [
  { label: "Heating", options: ["Radiant heating solutions", "Heat pumps", "Boilers", "Electric heat"] },
  { label: "Cooling", options: ["Cooling towers or dry coolers", "VRF & mini-split systems"] },
  { label: "Air and ventilation", options: ["Unit ventilators", "Dedicated outside air systems", "Fan coil or air handling solutions", "ERV / HRV solutions", "Air curtains", "Kitchen make-up air & exhaust systems"] },
  { label: "Heat transfer and water", options: ["Heat exchangers", "Coil replacements", "Water treatment systems"] },
  { label: "Specialty", options: ["Pool dehumidifiers / ice rink defrosters"] },
  { label: "Services", options: ["Installation services", "Other / not sure"] },
];

const MAX_FILE = 10 * 1024 * 1024;

type Field = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

export default function CostarsForm() {
  const [state, setState] = useState<"idle" | "sending">("idle");
  const [success, setSuccess] = useState<SuccessContent | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [invalid, setInvalid] = useState<Record<string, boolean>>({});
  const [fileName, setFileName] = useState<string | null>(null);
  const [fileTooBig, setFileTooBig] = useState(false);
  const [dragging, setDragging] = useState(false);

  const check = (el: Field) => {
    const ok = el.checkValidity() && el.value.trim() !== "";
    setInvalid((prev) => ({ ...prev, [el.name]: !ok }));
    return ok;
  };
  const recheck = (e: React.SyntheticEvent<Field>) => {
    if (invalid[e.currentTarget.name]) check(e.currentTarget);
  };
  const onBlur = (e: React.FocusEvent<Field>) => {
    if (e.currentTarget.value) check(e.currentTarget);
  };

  const onFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.currentTarget.files?.[0];
    setFileName(f ? f.name : null);
    setFileTooBig(Boolean(f && f.size > MAX_FILE));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const required = Array.from(form.querySelectorAll<Field>("[required]"));
    const bad: HTMLElement[] = required.filter((el) => !check(el));
    if (fileTooBig) bad.push(form.querySelector<HTMLInputElement>("#cs-file")!);
    if (bad.length) {
      bad[0].focus();
      return;
    }

    const data = new FormData(form);
    const showSuccess = () => {
      const email = String(data.get("email") ?? "");
      const product = String(data.get("product") ?? "");
      setSuccess({
        name: String(data.get("first_name") ?? ""),
        eyebrow: "COSTARS Request Received",
        body: <>Your <b>{product}</b> request is with the AMZ team. We&rsquo;ll reply to <b>{email}</b> with the next steps for your COSTARS purchase.</>,
      });
      form.reset();
      setFileName(null);
      setFileTooBig(false);
      setInvalid({});
    };
    // Honeypot: a real person never sees this field, so anything in it is a bot.
    if (data.get("botcheck")) {
      showSuccess();
      return;
    }
    const first = String(data.get("first_name") ?? "");
    const last = String(data.get("last_name") ?? "");
    data.set("subject", `COSTARS Program: ${String(data.get("product") ?? "enquiry")} from ${first} ${last}`.trim());
    data.set("from_name", "AMZ COSTARS Program enquiry");
    data.set("replyto", String(data.get("email") ?? ""));
    const file = data.get("attachment");
    if (file instanceof File && file.size === 0) data.delete("attachment");

    setState("sending");
    setError(null);
    const result = await submitFormDataToWeb3Forms(data);
    setState("idle");
    if (result.ok) showSuccess();
    else setError(result.error);
  };


  const fieldClass = (name: string) => `amz-cs__f${invalid[name] ? " is-invalid" : ""}`;
  const errProps = (name: string) => (invalid[name] ? { "aria-invalid": true, "aria-describedby": `cs-${name}-err` } : {});

  return (
    <>
    <form className="amz-cs__form" id="costars-form" noValidate aria-labelledby="amz-cs-fh" onSubmit={handleSubmit}>
      <h2 className="amz-cs__fh" id="amz-cs-fh">Start Your COSTARS Project</h2>
      <p className="amz-cs__fp">Takes about a minute. We reply by email.</p>
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", width: 1, height: 1, opacity: 0, pointerEvents: "none" }} />

      <div className={fieldClass("product")}>
        <label className="amz-cs__l" htmlFor="cs-product">What Do You Need?</label>
        <select className="amz-cs__s" id="cs-product" name="product" required defaultValue="" onBlur={onBlur} onChange={recheck} {...errProps("product")}>
          <option value="" disabled>Choose a product or service</option>
          {GROUPS.map((g) => (
            <optgroup key={g.label} label={g.label}>
              {g.options.map((o) => <option key={o}>{o}</option>)}
            </optgroup>
          ))}
        </select>
        <span className="amz-cs__err" id="cs-product-err">Choose a product or service.</span>
      </div>

      <div className={fieldClass("message")}>
        <label className="amz-cs__l" htmlFor="cs-message">Tell Us About the Project</label>
        <textarea className="amz-cs__t" id="cs-message" name="message" required placeholder="The building, what it’s doing, and your timeline." onBlur={onBlur} onInput={recheck} {...errProps("message")} />
        <span className="amz-cs__err" id="cs-message-err">Tell us a little about the project.</span>
      </div>

      <p className="amz-cs__step">Your details</p>
      <div className="amz-cs__row">
        <div className={fieldClass("first_name")}>
          <label className="amz-cs__l" htmlFor="cs-first_name">First Name</label>
          <input className="amz-cs__i" id="cs-first_name" name="first_name" autoComplete="given-name" required onBlur={onBlur} onInput={recheck} {...errProps("first_name")} />
          <span className="amz-cs__err" id="cs-first_name-err">Enter your first name.</span>
        </div>
        <div className={fieldClass("last_name")}>
          <label className="amz-cs__l" htmlFor="cs-last_name">Last Name</label>
          <input className="amz-cs__i" id="cs-last_name" name="last_name" autoComplete="family-name" required onBlur={onBlur} onInput={recheck} {...errProps("last_name")} />
          <span className="amz-cs__err" id="cs-last_name-err">Enter your last name.</span>
        </div>
      </div>
      <div className="amz-cs__row">
        <div className={fieldClass("email")}>
          <label className="amz-cs__l" htmlFor="cs-email">Email</label>
          <input className="amz-cs__i" id="cs-email" name="email" type="email" autoComplete="email" placeholder="name@organization.org" required onBlur={onBlur} onInput={recheck} {...errProps("email")} />
          <span className="amz-cs__err" id="cs-email-err">Enter a valid email address.</span>
        </div>
        <div className="amz-cs__f">
          <label className="amz-cs__l" htmlFor="cs-phone">Phone <span className="amz-cs__opt">optional</span></label>
          <input className="amz-cs__i" id="cs-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" />
        </div>
      </div>

      <div className={`amz-cs__f${fileTooBig ? " is-invalid" : ""}`}>
        <label className="amz-cs__l" htmlFor="cs-file">Drawings or Photos <span className="amz-cs__opt">optional</span></label>
        <div className={`amz-cs__drop${dragging ? " is-over" : ""}${fileName ? " has-file" : ""}`}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 16V4M7 9l5-5 5 5M4 20h16" /></svg>
          <span className="amz-cs__dt">
            <span>{fileName ? <b>{fileName}</b> : <><b>Choose a file</b> or drag it here</>}</span>
            <small>PDF, DWG, JPG, PNG, Word or Excel, up to 10 MB</small>
          </span>
          <input
            type="file"
            id="cs-file"
            name="attachment"
            accept=".pdf,.dwg,.dxf,.jpg,.jpeg,.png,.heic,.doc,.docx,.xls,.xlsx"
            onChange={onFile}
            onDragEnter={() => setDragging(true)}
            onDragLeave={() => setDragging(false)}
            onDrop={() => setDragging(false)}
            {...(fileTooBig ? { "aria-invalid": true, "aria-describedby": "cs-file-err" } : {})}
          />
        </div>
        <span className="amz-cs__err" id="cs-file-err">That file is over 10 MB. Choose a smaller file.</span>
      </div>

      {error && <p className="amz-cs__senderr" role="alert">{error}</p>}

      <div className="amz-cs__actions">
        <button className="amz-cs__btn" type="submit" disabled={state === "sending"}>
          {state === "sending" ? "Sending…" : "Send a Message"}
          <span aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span>
        </button>
        <p className="amz-cs__priv">Details are handled as described in our <Link href="/privacy">Privacy Policy</Link>.</p>
      </div>
    </form>
    <SuccessDialog content={success} onClose={() => setSuccess(null)} />
    </>
  );
}
