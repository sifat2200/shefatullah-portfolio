"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { showToast } from "./Effects";

export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      showToast("Email copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast(email);
    }
  };

  return (
    <button
      type="button"
      className="copy-button"
      onClick={copy}
      aria-label="Copy email address"
      title="Copy email address"
    >
      {copied ? <Check size={14} /> : <Copy size={14} />}
    </button>
  );
}
