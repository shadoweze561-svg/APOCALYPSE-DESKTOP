# APOCALYPSE DESKTOP Architecture

## Product direction
A hybrid desktop: a browser-based desktop shell on Android and desktop browsers, plus an optional authenticated remote-computing backend for genuine desktop workloads.

## Phase 1 — Browser desktop core
A static installable PWA provides a mobile-first desktop shell and lightweight browser tools. It includes local text-file storage/import/export, sandboxed HTML preview, a command-learning simulator, calculator, web launcher with bookmarks/history, Unity learning links, backup export and system information.

## Phase 2 — Remote workstation foundation
The `backend/` directory contains a Node.js API scaffold for provider discovery and remote-session lifecycle. It is intentionally non-provisioning and returns no cloud resources. It must be deployed separately from GitHub Pages. Provider-specific adapters, authentication, remote desktop streaming, session control, usage metering and billing controls are not yet connected.

## Phase 3 — Paid compute and Unity
A compatible remote Windows workstation may eventually run desktop software and Unity Editor. Requirements include provider/region availability, CPU/GPU/RAM/storage sizing, network quality, remote display/input, Unity licensing eligibility, secure account sign-in, and robust session stop/delete controls. Unity Editor compatibility must be tested on the selected host.

## Local storage
Workspace documents, bookmarks and history are stored in browser localStorage on the current device. Users should export backups; clearing browser data can erase local data. The app does not have unrestricted access to Android storage.

## Important boundaries
- The browser shell is not a Windows emulator.
- The terminal is a command-learning simulator, not a real shell.
- Code Studio previews HTML in a sandbox; it does not compile native apps.
- Websites open in the system browser when embedding is blocked.
- The Cloud Workstation panel is a roadmap/status view, not an active cloud PC.
- No provider, subscription, trial, server, or payment is activated by this repository.

## Cost and safety gates
Before any paid provisioning, the user must approve the provider, region, machine configuration, estimated price, billing interval and maximum spending cap. Display idle/storage/bandwidth charges and cancellation terms. Add server-side budget enforcement, automatic idle shutdown, short-lived credentials, audit logs and an emergency stop. Never embed API keys or provider credentials in frontend code or commit them to Git.

## Security
Never collect payment card details, Unity passwords, cloud secrets or API keys in the PWA. Use official provider-hosted authentication flows. Keep all provider credentials server-side.
