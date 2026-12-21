'use client';

import { useEffect, useRef, useState } from 'react';

type Props = { value: string; what: string; labels: { copy: string; copied: string; failed: string } };

// Discreto: só aparece ao passar o mouse ou focar no ícone (o pai precisa da classe "group").
export default function CopyButton({ value, what, labels }: Props) {
  const [message, setMessage] = useState('');
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    let result = labels.copied;
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      result = labels.failed;
    }
    setMessage(result);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMessage(''), 1800);
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`${labels.copy}: ${what}`}
      className="absolute left-1/2 bottom-full -translate-x-1/2 cursor-pointer whitespace-nowrap pb-2 text-xs text-muted opacity-0 pointer-events-none transition-opacity hover:text-accent focus-visible:opacity-100 group-hover:pointer-events-auto group-hover:opacity-100"
    >
      <span aria-hidden="true">{message || labels.copy}</span>
      <span role="status" className="sr-only">{message}</span>
    </button>
  );
}
