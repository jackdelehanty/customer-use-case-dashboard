# Customer Opportunity Dashboard Template

Reusable UiPath Coded Web App template for sales opportunity briefings. It gives account teams a customer-facing dashboard for the use case, current-state pain, phased roadmap, value assumptions, decision inputs, and recommendation.

## Use It

```bash
npm install
npm run dev
```

The app runs locally with Vite, typically at `http://localhost:5173/`.

## Customize

Most customer-facing content lives in `src/data/roadmap.ts`. Update the customer name, team, opportunity summary, snapshot metrics, roadmap phases, engagement recap, KPI assumptions, open questions, and reference story there.

Update the approved email list in `src/data/access.ts`. The access gate is lightweight client-side gating for demo sharing, not a security boundary.

See `docs/customization.md` for the recommended editing checklist.

## Deploy

This project is a UiPath Coded Web App. `vite.config.ts` already sets `base: './'`, which is required for UiPath-hosted assets.

```bash
npm run build
npm run uip:login-status
npm run uip:pack
npm run uip:publish
UIPATH_FOLDER_KEY=<folder-guid> npm run uip:deploy
```

See `docs/deployment.md` for packaging, publishing, deployment, and optional access logging.

See `docs/repository-publishing.md` before pushing the template to an internal GitHub organization.
