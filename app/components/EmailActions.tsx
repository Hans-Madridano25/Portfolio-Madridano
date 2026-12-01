"use client";

import { useState } from "react";

export default function EmailActions({ email }: { email: string }) {
  const [copyMessage, setCopyMessage] = useState("");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopyMessage("Email copied to clipboard.");
    } catch {
      setCopyMessage("Couldn’t copy automatically. Select the address and copy it.");
    }
  }

  return (
    <div className="contact-address-row">
      <a className="contact-address" href={`mailto:${email}`}>{email}</a>
      <button className="copy-email-button" onClick={copyEmail} type="button">
        Copy email
      </button>
      <span className="copy-email-status" role="status" aria-live="polite">
        {copyMessage}
      </span>
    </div>
  );
}
