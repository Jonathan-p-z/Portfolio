# yaiito.fr

Mon portfolio. Une seule page, bilingue FR/EN, exportée en statique et servie par Nginx.

## Direction visuelle

Look brutaliste façon outil bas niveau : fond noir, bordures pleines de 2 px, une seule couleur d'accent (`#FF4A2E`), Anton pour les titres, IBM Plex Mono pour tout le reste. Le vocabulaire vient du debug : barre d'outils F1 à F5, dump hexadécimal, registres, symboles `.text`, backtrace, point d'arrêt.

Les couleurs sont des variables CSS dans `src/app/globals.css`, exposées à Tailwind dans `tailwind.config.ts`. Changer l'accent, c'est changer une ligne.

## Stack

- **Next.js 14** App Router, `output: 'export'` (site statique dans `out/`)
- **next-intl** pour les traductions (`messages/fr.json`, `messages/en.json`)
- **Tailwind CSS**, **TypeScript** strict
- **Rust / WASM** : crate `wasm-tools` compilée avec wasm-pack
- **Nginx Alpine** dans Docker pour servir `out/`

## Structure

```
src/
├── app/[locale]/        layout (polices, metadata, hreflang) + page
├── components/
│   ├── Header.tsx       barre d'outils
│   ├── Footer.tsx
│   ├── MaskedText.tsx   champs masqués (client)
│   ├── CopyEmail.tsx    bouton "Copier mon email" (client)
│   ├── ui/              Panel, SectionHeading, ExternalLink
│   └── sections/        Hero, HexDump, Registers, Proofs, Projects,
│                        Demo + WasmConsole, Skills, Backtrace, Contact
├── data/                données typées (projets, preuves, compétences, octets du dump...)
├── lib/wasm.ts          chargement du module WASM et mise en forme des résultats
└── i18n/                config next-intl (routing, request)
messages/                textes FR et EN
wasm-tools/              crate Rust (analyze_logs, extract_iocs)
public/wasm/             sortie de wasm-pack, générée (ignorée par git)
Dockerfile, nginx.conf   image Nginx qui sert out/
.env.example             modèle de la variable d'environnement de contact
```

Les textes sont dans `messages/*.json`, les données dans `src/data/*.ts`, indexés par le même id. Rien n'est en dur dans le JSX.

## Lancer en local

Prérequis : Node, Rust avec la cible WASM, wasm-pack.

```bash
rustup target add wasm32-unknown-unknown
cargo install wasm-pack          # installé dans ~/.cargo/bin, à mettre dans le PATH
npm install
npm run build                    # compile le WASM puis exporte le site dans out/
```

Scripts npm :

| Script | Rôle |
| --- | --- |
| `npm run dev` | serveur de développement (la démo WASM demande `build:wasm` au moins une fois) |
| `npm run build:wasm` | `wasm-pack build` de `wasm-tools/` vers `public/wasm/` |
| `npm run build` | `build:wasm` puis `next build`, produit `out/` |
| `npm run lint` | ESLint (config Next) |
| `npm run typecheck` | `tsc --noEmit` |

`npm start` (`next start`) ne sert pas un export statique : pour tester le résultat, utiliser l'image Docker ci-dessous ou n'importe quel serveur de fichiers statiques sur `out/`.

### Email de contact

Le bouton "Copier mon email" lit `NEXT_PUBLIC_CONTACT_EMAIL_B64`, l'adresse encodée en base64. Pour l'encoder :

```bash
printf '%s' 'adresse@example.com' | base64
```

Mettre le résultat dans `.env.local` (ignoré par git, à créer à la main) :

```
NEXT_PUBLIC_CONTACT_EMAIL_B64=<valeur encodée>
```

`.env.example` sert de modèle avec une valeur d'exemple. S'il est absent du dépôt, le créer à la main avec la même ligne et une valeur factice. La variable est lue au build : il faut relancer `npm run build` après l'avoir changée. Sans elle, le bouton est désactivé.

## Déploiement

Le build se fait en local. L'image ne recompile rien, elle copie `out/` et `nginx.conf` :

```bash
npm run build
docker build -t yaiito-portfolio .
docker run --rm -p 8082:80 yaiito-portfolio
```

Le conteneur écoute sur le port 80. Sur le serveur, il est publié sur le port 8082 (`8082:80`).

## Ce qui mérite une explication

**Langues et URL.** L'export statique n'a pas de middleware, donc pas de détection de langue côté Next. Les pages sont `/fr` et `/en` (fichiers `fr.html` et `en.html`). Nginx redirige `/` vers `/en` si `Accept-Language` commence par `en`, sinon vers `/fr`, en 302 avec `Vary: Accept-Language` pour que le choix ne soit pas mis en cache. Chaque page a son `<html lang>`, un canonical et des balises `hreflang` fr, en et x-default. Le lien FR / EN de la barre pointe vers l'autre page.

**WASM.** `public/wasm/wasm_tools.js` est la sortie de `wasm-pack --target web`. Webpack ne doit pas essayer de la bundler : le chargement passe par `import(/* webpackIgnore: true */ '/wasm/wasm_tools.js')`, côté client uniquement, puis `mod.default()` instancie le binaire avant le premier appel. Tout tourne dans le navigateur, aucune requête vers un serveur.

**Champs masqués.** `MaskedText` affiche une suite de glyphes de longueur fixe. La vraie valeur n'existe nulle part dans le code. Au rendu serveur c'est une chaîne statique, l'animation démarre après hydratation (pas de décalage), et elle reste figée avec `prefers-reduced-motion`. Pas d'interaction, `aria-label` "Information masquée".

**Email.** Il n'est jamais en clair dans le dépôt ni dans le HTML. La variable base64 est injectée dans le JS au build et décodée avec `atob` seulement au clic, puis copiée dans le presse-papiers. Si le navigateur refuse, l'adresse s'affiche dans le bouton pour une copie manuelle. C'est une protection contre les scrapers simples, pas un secret.

**Dump hexadécimal.** 16 octets par ligne quand le panneau est assez large, 8 sinon. Le choix se fait avec une container query CSS sur la largeur du panneau, pas de l'écran, et la taille de police suit cette largeur (`cqi`) : jamais de défilement horizontal.

**Polices.** Anton et IBM Plex Mono passent par `next/font/google` : téléchargées au build, servies depuis `/_next`, aucune requête vers Google chez le visiteur.

**Nginx.** `try_files $uri $uri.html` pour les pages exportées, cache d'un an sur `/_next/static/` (noms hashés), cache court sur `/wasm/`, en-têtes `X-Content-Type-Options`, `Referrer-Policy` et `X-Frame-Options`. Pas encore de Content-Security-Policy : il faudra l'écrire et la tester avec le WASM (`wasm-unsafe-eval`).
