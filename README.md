# APOCALYPSE DESKTOP

A mobile-first, installable desktop-style workspace designed to run on Android and other modern browsers.

## Project direction

APOCALYPSE DESKTOP uses a hybrid architecture:

1. A local progressive web app (PWA) provides the desktop interface and lightweight tools.
2. A separately provisioned cloud Windows machine may later provide real Windows applications and Unity Editor through a secure remote-desktop connection.

## Important limitations of the first prototype

The initial PWA does not install or emulate Windows, run arbitrary native desktop applications, or run the Unity Editor locally. Those workloads require a real compatible machine. Cloud computing must remain opt-in, and any provider charges must be disclosed before activation.

## Planned first-release features

- Responsive desktop, taskbar, start menu, and window controls
- Local file workspace and lightweight code editor
- Exportable project files
- Educational simulated terminal (not an operating-system shell)
- Software center and Unity Personal onboarding guide
- Cloud PC connection panel reserved for a future secure integration
- Installable PWA with offline app-shell support

## Security principles

- Never ask users to enter Unity passwords or access tokens into this app.
- Use official Unity account and licensing flows.
- Do not connect paid cloud resources without explicit user approval.

## Development

The first prototype is a static web application. Open `index.html` in a browser or serve the repository with any static web server. See `ARCHITECTURE.md` for the implementation plan.
