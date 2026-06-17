# Customization Guide

Use this checklist when adapting the template for a specific customer opportunity.

## Content

- Update `opportunityProfile` in `src/data/roadmap.ts` with the customer name, team, opportunity name, summary, snapshot metrics, and closing recommendation.
- Update `heroChips` with the four messages the account team wants reinforced.
- Replace `customerEngagements` with the real discovery calls, demos, validation sessions, and agreed outcomes.
- Update `challenges` with the customer's current-state pain points.
- Tune `phases` to match the proposed implementation path. Keep Phase 1 scoped and governed unless the customer has already approved broader automation.
- Update `workflowSteps` to reflect the first-release operating model.
- Replace `decisionQuestions` with confirmed assumptions and open items needed for proposal readiness.
- Update `kpis`, `discoveryInsights`, `openAssumptions`, and `referenceStory` with customer-specific evidence.

## Access

- Update `src/data/access.ts` before sharing a demo link.
- Keep `uipath.com` if internal UiPath teammates should always be allowed.
- Remove `example.com` before using this with a real customer.

## Branding

- The header intentionally uses text labels instead of customer logos so the repo can be shared safely.
- If a customer logo is approved for use, add it under `src/assets/` and update `HeaderNav.tsx` and `AccessGate.tsx`.
- Keep cards, controls, and panels at small radius and avoid decorative one-off styling so each copy of the template remains easy to maintain.

## Value Model

- The calculator in `src/components/ValueCalculator.tsx` models returned capacity and payback from volume, effort reduction, labor cost, implementation cost, and annual program cost.
- Use the calculator for directional opportunity sizing, then replace defaults with customer-confirmed inputs before sharing externally.
- Add new value categories only when the customer can support them with data.
