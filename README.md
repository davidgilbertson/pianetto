# Pianetto

Placeholder web client for the upcoming Pianetto scale practice experience. The UI currently
shows a landing screen while the interactive features are under construction.

## Local development

- `npm run dev` starts Vite in development mode on http://localhost:8084.
- `npm run preview` serves the production build locally on port 8084.
- `npm run build` outputs the production bundle in `dist/`.

## Deploying to Firebase Hosting

1. Ensure you are authenticated with the Firebase CLI (`firebase login`).
2. Run `npm run deploy` to build the project and deploy hosting assets to the
   `pianetto` Firebase project.

Firebase configuration lives in `firebase.json` and `.firebaserc`. Deployments upload the contents of
`dist/`, with a fallback rewrite to `index.html` so that client-side routing continues to work.
