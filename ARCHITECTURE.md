# Architecture

## Phase 1 — Free local PWA
A static, installable web app provides the desktop shell and lightweight browser-based tools. It can run on Android without a computer. User-created notes and files stay in the browser's local storage in this prototype.

## Future cloud workstation
A real Windows machine could later host Windows applications and Unity Editor, but cloud compute usually costs money. It is explicitly outside the zero-budget first release. No server or subscription is provisioned by this repository.

## First prototype boundaries
- The terminal is an educational command simulator, not a real shell.
- The file workspace stores text files in browser storage; it does not access the whole Android filesystem.
- The code editor edits text and exports files; it does not compile arbitrary native applications.
- Unity onboarding links to official Unity pages and does not bypass eligibility, account, or licensing rules.

## Security
Never collect Unity passwords, payment details, cloud secrets, or API keys in the PWA. Use official provider-hosted authentication flows for any future integration.
