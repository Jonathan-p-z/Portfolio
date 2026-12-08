'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { formatIocResult, formatLogResult, loadWasmTools, type WasmTools } from '@/lib/wasm';

type Labels = {
  tools: string;
  inputLabel: string;
  analyze: string;
  loading: string;
  loadError: string;
  noInput: string;
  errorPrefix: string;
  result: string;
};

type ToolId = 'log_analyzer' | 'ioc_extractor';

const TOOLS: ToolId[] = ['log_analyzer', 'ioc_extractor'];

const SAMPLES: Record<ToolId, string> = {
  log_analyzer: [
    '192.168.1.50 - - [15/Apr/2026] "GET /admin HTTP/1.1" 401 512',
    '192.168.1.50 - - [15/Apr/2026] "GET /admin HTTP/1.1" 401 512',
    '192.168.1.1 - - [15/Apr/2026] "GET /index.html HTTP/1.1" 200 1824',
    'Failed password for root from 10.0.0.5 port 22',
  ].join('\n'),
  ioc_extractor: [
    'Suspicious connection from 192.168.1.100 to evil.com',
    'File hash: 44d88612fea8a8f36de82e1278abb02f',
    'CVE-2021-44228 exploited, contact: attacker@evil.com',
    'SHA256: e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
  ].join('\n'),
};

type Output = { lines: string[]; error?: string };

export default function WasmConsole({ labels }: { labels: Labels }) {
  const ids = useId();
  const wasm = useRef<WasmTools | null>(null);
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading');
  const [tool, setTool] = useState<ToolId>('log_analyzer');
  const [inputs, setInputs] = useState(SAMPLES);
  const [outputs, setOutputs] = useState<Partial<Record<ToolId, Output>>>({});

  useEffect(() => {
    let alive = true;
    loadWasmTools()
      .then((mod) => {
        if (!alive) return;
        wasm.current = mod;
        setState('ready');
      })
      .catch((err: unknown) => {
        console.error('WASM load error:', err);
        if (alive) setState('error');
      });
    return () => {
      alive = false;
    };
  }, []);

  function analyze() {
    const mod = wasm.current;
    if (!mod) return;
    const input = inputs[tool];
    let output: Output;
    if (!input.trim()) {
      output = { lines: [], error: labels.noInput };
    } else {
      try {
        output = {
          lines:
            tool === 'log_analyzer'
              ? formatLogResult(mod.analyze_logs(input))
              : formatIocResult(mod.extract_iocs(input)),
        };
      } catch (e) {
        output = { lines: [], error: `${labels.errorPrefix} ${String(e)}` };
      }
    }
    setOutputs((prev) => ({ ...prev, [tool]: output }));
  }

  const output = outputs[tool];
  const inputId = `${ids}-input`;

  return (
    <div className="min-w-0 border-2 border-bg bg-bg text-fg shadow-[10px_10px_0_var(--accent)]">
      <div
        role="group"
        aria-label={labels.tools}
        className="flex flex-wrap gap-3 border-b border-line px-3.5 py-2.5 text-xs font-semibold"
      >
        {TOOLS.map((id) => (
          <button
            key={id}
            type="button"
            aria-pressed={tool === id}
            onClick={() => setTool(id)}
            className={
              tool === id
                ? 'border border-accent bg-accent px-2.5 py-0.5 text-bg'
                : 'border border-muted px-2.5 py-0.5 text-soft hover:border-fg hover:text-fg'
            }
          >
            {id}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-3 p-[18px]">
        <label htmlFor={inputId} className="sr-only">
          {labels.inputLabel}
        </label>
        <textarea
          id={inputId}
          value={inputs[tool]}
          onChange={(e) => setInputs((prev) => ({ ...prev, [tool]: e.target.value }))}
          spellCheck={false}
          rows={5}
          className="w-full resize-y border border-line bg-surface p-3 font-mono text-[12.5px] leading-relaxed text-soft focus:border-accent"
        />

        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={analyze}
            disabled={state !== 'ready'}
            className="bg-accent px-[18px] py-[9px] font-semibold text-bg hover:bg-hover disabled:cursor-wait disabled:opacity-60"
          >
            {labels.analyze}
          </button>
          {state === 'loading' && <span className="text-xs text-muted">{labels.loading}</span>}
          {state === 'error' && <span className="text-xs text-accent">{labels.loadError}</span>}
        </div>

        <div aria-live="polite">
          {output && (
            <section aria-label={labels.result} className="border-t border-line pt-3 text-[12.5px]">
              {output.error ? (
                <p className="text-accent">{output.error}</p>
              ) : (
                <ul>
                  {output.lines.map((line, i) => (
                    <li key={i} className="break-words">
                      <span aria-hidden="true" className="text-accent">
                        {'> '}
                      </span>
                      {line}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
