# Praxis Felsenau, Wald ZH

Website of the practice: https://praxis-felsenau.ch. Next.js 15 (App Router), React 18, plain CSS.

```bash
npm ci
npm run dev     # http://localhost:3000
npm run build && npm start
npm run lint
```

## Where to change what

| What | File |
|---|---|
| Name, phone, address, opening hours, menu, partners | `data/siteData.js` (the name is one constant, `NAME`) |
| Services: groups, card texts, links | `data/services.js` |
| Text, title, meta and questions of a service page | `data/serviceTexts.js` |
| Questions of the homepage (also the FAQPage schema) | `data/homeFaq.js` |
| Doctors, and the two names that are not confirmed yet | `data/team.js` |
| Ratgeber: articles and news | `data/articles.js` |
| Old addresses and redirects | `next.config.js`, addresses that are gone: `middleware.js` |
| Colours, type | `styles/globals.css` |

`components/PrpLongevitySection.js`, `components/NaturmedizinModal.js` and `data/unchangedTexts.js` hold texts the
practice does not want changed. Only their colours are adapted, at the end of `styles/sections.css`.

## Rules

- Swiss spelling: "ss", never the German sharp s.
- No fact without a source from the practice. The practice works by appointment only.
- A service or doctor has one address. If it changes, add a permanent redirect in `next.config.js`.

---
Designed by Jerumed Nexus GmbH
