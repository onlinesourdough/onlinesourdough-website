import { useState, useEffect } from "react";
import "./copy-email.css";

export function CopyEmail({ address }) {
  const [status, setStatus] = useState(null);
  useEffect(() => {
    if (!status) return;
    const reset = setTimeout(() => setStatus(null), 3000);
    return () => clearTimeout(reset);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(address);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <span className="copy-email">
      <button
        type="button"
        onClick={copy}
        aria-label={"Copy " + address}
        title="Copy email address"
      >
        <span>{address}</span>
        <svg
          aria-hidden="true"
          width="18"
          height="18"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        >
          <rect x="7" y="7" width="10" height="11" rx="2" />
          <path d="M4 13H3a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v1" />
        </svg>
      </button>
      <span role="status">
        {status === "copied" && (
          <svg
            aria-hidden="true"
            width="14"
            height="14"
            viewBox="0 0 16 16"
            fill="none"
          >
            <path d="m2 8 4 4 8-9" stroke="currentColor" strokeWidth="2" />
          </svg>
        )}
        {status === "copied" && "Copied " + address}
        {status === "failed" && "Select the address to copy it"}
      </span>
    </span>
  );
}
