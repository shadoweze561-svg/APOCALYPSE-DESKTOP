# APOCALYPSE DESKTOP Architecture

## Phase 1 — Browser desktop core
A static installable PWA provides a mobile-first desktop shell and lightweight browser tools. The current release includes a local text-file workspace, file import/export, a restricted HTML preview, a learning terminal simulator, arithmetic calculator, web launcher, Unity learning links, backup export and system information.

## Local storage
Workspace documents are stored in browser localStorage on the current device. Users should export backups; clearing browser data can erase local documents. The app does not have unrestricted access to Android storage.

## Important boundaries
- This is a web desktop environment, not a Windows emulator.
- The terminal is a command-learning simulator, not a real shell.
- The code studio edits text and previews HTML in a sandboxed iframe; it does not compile native apps.
- The web launcher opens websites in the system browser; it is not a full embedded browser.
- Unity Editor requires a compatible computer or a separately provisioned remote workstation.
- The Cloud Workstation panel is informational only. No cloud host, subscription, trial or payment is activated.

## Future hybrid workstation
A real remote Windows or Linux host may later provide native desktop applications and Unity Editor. Before connecting any provider, compare compute/GPU capability, storage, bandwidth, idle billing, regional availability, security and cancellation terms. Obtain the user's explicit approval before any purchase or paid provisioning.

## Security
Never collect payment card details, Unity passwords, cloud secrets or API keys in this PWA. Use official provider-hosted authentication flows for future integrations.
