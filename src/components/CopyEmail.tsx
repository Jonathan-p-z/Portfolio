'use client';

import { useEffect, useRef, useState } from 'react';

type Labels = { copy: string; copied: string; unavailable: string; manual: string };

type Status = { kind: 'idle' } | { kind: 'copied' } | { kind: 'manual'; email: string };

// Inlined at build time from .env.local. Base64 keeps the address out of the
// HTML and away from naive scrapers; it is only decoded on click.
const ENCODED = process.env.NEXT_PUBLIC_CONTACT_EMAIL_B64;

export default function CopyEmail({ labels }: { labels: Labels }) {
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const timer = useRef<number>();

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    if (!ENCODED) return;
    let email: string;
    try {
      email = atob(ENCODED);
    } catch {
      return;
    }
    try {
      // Throws when the API is missing (non secure origin) or denied
      await navigator.clipboard.writeText(email);
      setStatus({ kind: 'copied' });
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setStatus({ kind: 'idle' }), 2000);
    } catch {
      setStatus({ kind: 'manual', email });
    }
  }

  let label = labels.copy;
  if (!ENCODED) label = labels.unavailable;
  else if (status.kind === 'copied') label = labels.copied;

  return (
    <button
      type="button"
      onClick={copy}
      disabled={!ENCODED}
      className="border-2 border-bg bg-bg px-6 py-3.5 text-left font-semibold text-fg hover:bg-fg hover:text-bg disabled:cursor-not-allowed disabled:opacity-70"
    >
      <span aria-live="polite">
        {status.kind === 'manual' ? (
          <>
            {labels.manual} <span className="select-all break-all">{status.email}</span>
          </>
        ) : (
          label
        )}
      </span>
    </button>
  );
}
