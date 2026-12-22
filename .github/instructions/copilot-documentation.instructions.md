---
applyTo: "docs/**/*.md"
---
# Project documentation writing guidelines

## General Guidelines

- Write clear, concise, present-tense documentation for developers and app users.
- Use the repository's actual names, versions, paths, scripts, and platform behavior.
- Verify commands against `package.json`, `angular.json`, `capacitor.config.ts`, or the named external repository.
- Keep architecture statements aligned with Angular 20 standalone components, lazy routes, Ionic 8, Capacitor 8,
  and the separate backend repository.
- Describe the app as z-control Image to Text, not a reusable setup template.
- Document the image acquisition/compression/OCR flow as frontend work that invokes the secure
  `extractTextFromImage` callable; keep shared backend implementation in the backend repository.
- State whether setup or behavior applies to web, Android, Firebase emulator, staging, or production.
- Document browser and native differences separately when they affect authentication, storage, connectivity,
  status bars, navigation, or Firebase emulator connections.
- Keep privacy statements accurate and separate local persistence, authentication data, and Firebase usage.
- Do not include `.env.local` values, Firebase credentials, signing passwords, keystore paths, or private URLs.
- Do not instruct developers to edit generated environment files, `www/`, or generated Android web assets.

## Grammar

- Use present tense and active voice.
- Write factual statements and direct commands.
- Avoid vague modal phrases such as "could", "would", "might", or "possibly".
- Use second person for setup instructions.
- Keep list items parallel and lead with the action.

## Markdown Guidelines

- Use headings to organize content.
- Use tables only when columns make comparisons easier.
- Use bullet lists for independent requirements or steps.
- Use numbered lists only for ordered procedures.
- Use fenced code blocks for commands and keep commands on copyable, shell-independent lines.
- Use relative Markdown links for repository files and the external backend repository link for backend documentation.
- Update `docs/README.md` when adding or moving a guide.
- Update the root `README.md` for project-wide setup, architecture, package scripts, or source structure changes.
- Keep README structure examples and documented commands synchronized with the repository.

## Project-specific documentation

- Verify npm commands against `package.json`. Common development commands include `npm start`,
  `npm run start:prod`, `npm run generate-env`, `npm run lint`, `npm run build`, `npm test`,
  `npm test -- --watch=false`, `npm run test:coverage`, and `npm run emulators:start`.
- Verify Android and release commands against `docs/` and `package.json`; do not invent Gradle or
  signing commands that differ from the repository guides.
- Document environment source and templates, not generated credential values:
  `src/environments/environment.ts`, `src/environments/environment.prod.ts`,
  `src/environments/environment.template.ts`, `src/environments/environment.prod.template.ts`,
  `.env.local.template`, and `tools/generate-env.js`.
- Preserve browser and native behavior separately when changes affect authentication, storage, connectivity,
  navigation, status bars, safe areas, or Firebase emulator connections.
- Preserve the Firebase emulator guard: development/web may use localhost or `127.0.0.1`, while
  production/native builds must not use emulator hosts.
- Use `npm run emulators:start` for local Firebase emulator work and start the shared backend emulator
  configuration from the separate backend repository.
- Keep backend implementation and backend testing in the separate `z-control-backend-functions` repository.
- For Android work, document `npm run generate-env`, `npm run build`, `npx cap sync android`,
  `npx cap open android`, and the existing release guides under `docs/upload-to-google-playstore/`.
- For localized UI changes, list both `src/assets/i18n/en.json` and `src/assets/i18n/de.json`.
- Remove obsolete setup instructions instead of leaving alternative instructions that describe different architecture.
- Update `docs/README.md` when a new or moved guide changes the documentation index.
- Keep privacy claims consistent with the implemented behavior. Distinguish local photo/history storage
  from Firebase authentication, usage statistics, quota checks, and secure OCR calls.

## AI/Maintainer Guidance

- Put repository-wide conventions in `.github/copilot-instructions.md`.
- Use `.github/instructions/*.instructions.md` for path-specific guidance.
- Keep instructions concise and operational: state the required action and its rationale.
- Avoid duplicating complete setup guides; link to `docs/` for detailed procedures.
- Preserve separate ownership: frontend implementation in this repository and Cloud Functions/backend tests in
  `z-control-backend-functions`.
