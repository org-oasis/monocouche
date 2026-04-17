# Touche Monocouche

Site vitrine pour **Touche Monocouche** — artisan BTP basé à Ferdjioua (Mila) :
maçonnerie & chef de chantier, façade monocouche, plâtre projeté. Intervention
dans toutes les wilayas d'Algérie.

**Slogan** : *Monocouche, plâtre, maçonnerie | Travaux sérieux*

## Stack

- **Astro 5** — static site generator, output `static` pour GitHub Pages
- **React 19** — îlots interactifs (slider avant/après, formulaire devis)
- **Tailwind CSS 4** — via `@tailwindcss/vite`, tokens OKLCH
- **Astro i18n natif** — FR (default) + AR (فصحى) avec RTL complet
- **@astrojs/sitemap** — sitemap multilingue (`hreflang`)
- **GSAP / Motion** — animations micro, respect `prefers-reduced-motion`
- **GitHub Actions + `withastro/action@v6`** — deploy auto sur push `main`

## Scripts

```bash
npm install          # installation
npm run dev          # serveur dev sur http://localhost:4321
npm run build        # build production vers dist/
npm run preview      # servir le build local
npm run check        # vérification types Astro
```

## Structure

```
.
├── astro.config.mjs       # config i18n FR/AR, sitemap, Tailwind 4
├── src/
│   ├── pages/             # routes Astro (FR à la racine, AR sous /ar)
│   ├── layouts/           # BaseLayout avec SEO, hreflang, fonts
│   ├── components/        # Header, Footer, Hero, Services, WhatsappFloat, LanguageSwitcher
│   ├── i18n/              # ui.ts (traductions), utils.ts (helpers)
│   ├── config/site.ts     # données métier (téléphones, email, services)
│   └── styles/global.css  # tokens Tailwind 4, palette OKLCH
├── public/
│   ├── CNAME              # domaine custom touche-monocouche.com
│   ├── favicon.svg
│   └── robots.txt
└── .github/workflows/deploy.yml
```

## Déploiement

1. Repo GitHub → Settings → Pages → Source : **GitHub Actions**
2. Domaine custom : le fichier `public/CNAME` contient `touche-monocouche.com`
3. Push sur `main` → déploiement auto via le workflow
4. DNS : créer un `CNAME` / `A` pointant vers les IP GitHub Pages (185.199.108.153, etc.)

## i18n

- FR à la racine : `/`, `/services`, `/contact`…
- AR sous préfixe : `/ar/`, `/ar/services`, `/ar/contact`…
- Switch langue instantané via flag 🇫🇷/🇩🇿 dans le header
- `hreflang` : `fr-DZ`, `ar-DZ`, `x-default`
- RTL complet quand `lang="ar"` (mirroring via utilitaires Tailwind `rtl:`)

## Roadmap (phases à venir)

Voir `PLAN.md` pour le détail. Ordre :

- [ ] Phase 1 — Recherche marché & personas (en cours, agent)
- [x] Phase 0 — Scaffold Astro + i18n + deploy
- [ ] Phase 2 — Pages services détaillées, réalisations, devis
- [ ] Phase 3 — Schema.org, pages wilaya programmatiques
- [ ] Phase 4 — Animations (GSAP/Motion), slider avant/après
- [ ] Phase 5 — QA Lighthouse + E2E Playwright
