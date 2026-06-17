# Deployment Guide

This project deploys as a UiPath Coded Web App.

## Local Validation

```bash
npm install
npm test
```

`npm test` runs lint and production build.

## UiPath Package Flow

Run the steps in order:

```bash
npm run build
npm run uip:login-status
npm run uip:pack
npm run uip:publish
UIPATH_FOLDER_KEY=<folder-guid> npm run uip:deploy
```

Notes:

- `npm run build` must produce `dist/` before packing.
- `npm run uip:pack` writes the package under `.uipath/`.
- `npm run uip:publish` registers the coded web app and writes `.uipath/app.config.json`.
- `npm run uip:deploy` requires a folder key GUID. Do not rely on the interactive folder picker.
- Bump the package version in `package.json` scripts before publishing a new version.

## UiPath Config

`uipath.json` is intentionally blank in the template. `uip codedapp pack` can populate the OAuth client information. Use the API base URL for the target environment:

- Production: `https://api.uipath.com`
- Staging: `https://staging.api.uipath.com`
- Alpha: `https://alpha.api.uipath.com`

## Optional Access Logging

The frontend can send approved-open events to a backend endpoint configured with `VITE_ACCESS_LOG_ENDPOINT`.

The included Node handler writes to a UiPath Data Fabric entity through `@uipath/uipath-typescript`. To use it:

1. Create a Data Fabric entity using `.uipath/access-log-entity.json` as the field reference.
2. Copy `.env.example` to `.env` on the backend host.
3. Set `ACCESS_LOG_ENTITY_ID`, allowed origins, approved emails, UiPath org, tenant, client ID, and client secret.
4. Build the frontend with `VITE_ACCESS_LOG_ENDPOINT` set to the public backend URL.

Do not put `UIPATH_CLIENT_SECRET` in the browser build.
