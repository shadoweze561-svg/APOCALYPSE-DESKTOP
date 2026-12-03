# Remote workstation API scaffold

This folder is a starting point for the hybrid architecture. It is deliberately non-provisioning: it cannot create, start, resize, or pay for a cloud computer.

## Run locally
Requires Node.js 20 or newer.

```sh
API_TOKEN="replace-with-a-long-random-secret" node server.mjs
```

Set `ALLOWED_ORIGIN` to the exact deployed frontend origin when hosting the API separately. Keep `API_TOKEN` on the server only. Never put it in app.js, HTML, GitHub Pages, or a public repository.

## Endpoints
- `GET /api/health` — public status; reports scaffold-only.
- `GET /api/providers` — authenticated; currently returns no configured providers.
- `GET /api/sessions` — authenticated; currently returns no sessions.
- `POST /api/sessions` — authenticated; deliberately returns 503 until provider, pricing, approval, and shutdown safeguards exist.

## Before real cloud provisioning
1. Select a provider available in the user's region.
2. Confirm GPU/CPU, RAM, storage, network, remote display protocol and Unity compatibility.
3. Show a written estimate, billing unit, idle charges, storage charges, taxes, cancellation and shutdown behavior.
4. Require explicit approval for the provider, configuration, and spending cap.
5. Store provider credentials only in server-side environment secrets.
6. Add hard spending limits, short-lived sessions, idle auto-stop, audit logs and a manual kill switch.
7. Test stop/delete behavior before enabling paid creation.

Do not deploy this scaffold as a public production service without authentication, HTTPS, rate limiting, monitoring, and a reviewed security model.
