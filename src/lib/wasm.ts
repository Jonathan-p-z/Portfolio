export type WasmTools = {
  default: (wasmUrl?: string) => Promise<unknown>;
  analyze_logs: (input: string) => string;
  extract_iocs: (input: string) => string;
};

type LogResult = {
  total_lines: number;
  top_ips: [string, number][];
  error_codes: Record<string, number>;
  bruteforce: string[];
};

type IocResult = {
  ips: string[];
  domains: string[];
  hashes: Record<string, string[]>;
  cves: string[];
  emails: string[];
};

let loading: Promise<WasmTools> | null = null;

// The module is a static file, not part of the bundle: webpackIgnore keeps
// webpack from trying to resolve it at build time. Cached so it loads once.
export function loadWasmTools(): Promise<WasmTools> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('WASM tools only run in the browser'));
  }
  if (!loading) {
    // @ts-expect-error: public/ asset, unknown to TypeScript
    loading = import(/* webpackIgnore: true */ '/wasm/wasm_tools.js')
      .then(async (mod: WasmTools) => {
        // Instantiate the .wasm binary before any exported function is called
        await mod.default();
        return mod;
      })
      .catch((err: unknown) => {
        loading = null; // allow a retry on next mount
        throw err;
      });
  }
  return loading;
}

const list = (items: string[]) => items.join(', ') || 'none';

export function formatLogResult(json: string): string[] {
  const d: LogResult = JSON.parse(json);
  const topIps = d.top_ips.slice(0, 8).map(([ip, count]) => `${ip} (${count})`);
  const codes = Object.entries(d.error_codes)
    .sort((a, b) => b[1] - a[1])
    .map(([code, count]) => `${code} (${count})`);
  return [
    `total_lines: ${d.total_lines}`,
    `top_ips: ${list(topIps)}`,
    `error_codes: ${list(codes)}`,
    `bruteforce: ${list(d.bruteforce)}`,
  ];
}

export function formatIocResult(json: string): string[] {
  const d: IocResult = JSON.parse(json);
  const hashKinds = Object.keys(d.hashes);
  const hashes = hashKinds.length
    ? hashKinds.map((kind) => `hashes [${kind}]: ${list(d.hashes[kind])}`)
    : ['hashes: none'];
  return [
    `ips: ${list(d.ips)}`,
    `domains: ${list(d.domains)}`,
    ...hashes,
    `cves: ${list(d.cves)}`,
    `emails: ${list(d.emails)}`,
  ];
}
