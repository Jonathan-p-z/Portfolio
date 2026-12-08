# yaiito.fr

My portfolio. A single page, bilingual FR/EN, exported as static files and served by Nginx.

## Visual direction

Brutalist look inspired by low-level tools: black background, solid 2 px borders, a single accent color (`#FF4A2E`), Anton for headings, IBM Plex Mono for everything else. The vocabulary comes from debugging: F1 to F5 toolbar, hex dump, registers, `.text` symbols, backtrace, breakpoint.

Colors are CSS variables in `src/app/globals.css`, exposed to Tailwind in `tailwind.config.ts`. Changing the accent means changing one line.

## Stack

- **Next.js 14** App Router, `output: 'export'` (static site in `out/`)
- **next-intl** for translations (`messages/fr.json`, `messages/en.json`)
- **Tailwind CSS**, strict **TypeScript**
- **Rust / WASM**: `wasm-tools` crate compiled with wasm-pack
- **Nginx Alpine** in Docker to serve `out/`

## Structure

```
src/
├── app/[locale]/        layout (fonts, metadata, hreflang) + page
├── components/
│   ├── Header.tsx       toolbar
│   ├── Footer.tsx
│   ├── MaskedText.tsx   masked fields (client)
│   ├── CopyEmail.tsx    "Copy my email" button (client)
│   ├── ui/              Panel, SectionHeading, ExternalLink
│   └── sections/        Hero, HexDump, Registers, Proofs, Projects,
│                        Demo + WasmConsole, Skills, Backtrace, Contact
├── data/                typed data (projects, proofs, skills, dump bytes...)
├── lib/wasm.ts          WASM module loading and result formatting
└── i18n/                next-intl config (routing, request)
messages/                FR and EN texts
wasm-tools/              Rust crate (analyze_logs, extract_iocs)
public/wasm/             wasm-pack output, generated (ignored by git)
Dockerfile, nginx.conf   Nginx image that serves out/
.env.example             template for the contact environment variable
```

Texts live in `messages/*.json` and data in `src/data/*.ts`, both keyed by the same id. Nothing is hardcoded in the JSX.

## Running locally

Requirements: Node, Rust with the WASM target, wasm-pack.

```bash
rustup target add wasm32-unknown-unknown
cargo install wasm-pack          # installed in ~/.cargo/bin, add it to your PATH
npm install
npm run build                    # compiles the WASM then exports the site to out/
```

npm scripts:

| Script | Purpose |
| --- | --- |
| `npm run dev` | development server (the WASM demo needs `build:wasm` at least once) |
| `npm run build:wasm` | `wasm-pack build` of `wasm-tools/` into `public/wasm/` |
| `npm run build` | `build:wasm` then `next build`, produces `out/` |
| `npm run lint` | ESLint (Next config) |
| `npm run typecheck` | `tsc --noEmit` |

`npm start` (`next start`) does not serve a static export. To test the result, use the Docker image below or any static file server on `out/`.

### Contact email

The "Copy my email" button reads `NEXT_PUBLIC_CONTACT_EMAIL_B64`, the address encoded in base64. To encode it:

```bash
printf '%s' 'adresse@example.com' | base64
```

Put the result in `.env.local` (ignored by git, create it by hand):

```
NEXT_PUBLIC_CONTACT_EMAIL_B64=<encoded value>
```

`.env.example` is a template with a sample value. If it is missing from the repo, create it by hand with the same line and a dummy value. The variable is read at build time, so you need to rerun `npm run build` after changing it. Without it, the button is disabled.

## Deployment

The build happens locally. The image recompiles nothing, it just copies `out/` and `nginx.conf`:

```bash
npm run build
docker build -t yaiito-portfolio .
docker run --rm -p 8082:80 yaiito-portfolio
```

The container listens on port 80. On the server, it is published on port 8082 (`8082:80`).

## Things worth explaining

**Languages and URLs.** A static export has no middleware, so Next does no language detection. The pages are `/fr` and `/en` (files `fr.html` and `en.html`). Nginx redirects `/` to `/en` if `Accept-Language` starts with `en`, otherwise to `/fr`, with a 302 and `Vary: Accept-Language` so the choice is not cached. Each page has its own `<html lang>`, a canonical and `hreflang` tags for fr, en and x-default. The FR / EN link in the toolbar points to the other page.

**WASM.** `public/wasm/wasm_tools.js` is the output of `wasm-pack --target web`. Webpack must not try to bundle it: it is loaded with `import(/* webpackIgnore: true */ '/wasm/wasm_tools.js')`, client side only, then `mod.default()` instantiates the binary before the first call. Everything runs in the browser, with no request to a server.

**Masked fields.** `MaskedText` displays a string of glyphs of fixed length. The real value exists nowhere in the code. On the server render it is a static string, the animation starts after hydration (no layout shift), and it stays frozen with `prefers-reduced-motion`. No interaction, `aria-label` "Hidden information".

**Email.** It is never in plain text in the repo or in the HTML. The base64 variable is injected into the JS at build time and decoded with `atob` only on click, then copied to the clipboard. If the browser refuses, the address is shown in the button so it can be copied manually. This protects against simple scrapers, it is not a secret.

**Hex dump.** 16 bytes per line when the panel is wide enough, 8 otherwise. The switch uses a CSS container query on the panel width, not the screen width, and the font size follows that width (`cqi`): no horizontal scrolling, ever.

**Fonts.** Anton and IBM Plex Mono go through `next/font/google`: downloaded at build time, served from `/_next`, no request to Google from the visitor.

**Nginx.** `try_files $uri $uri.html` for the exported pages, one-year cache on `/_next/static/` (hashed names), short cache on `/wasm/`, `X-Content-Type-Options`, `Referrer-Policy` and `X-Frame-Options` headers. No Content-Security-Policy yet: it will need to be written and tested with the WASM (`wasm-unsafe-eval`).
