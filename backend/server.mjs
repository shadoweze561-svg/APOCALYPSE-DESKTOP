/**
 * APOCALYPSE DESKTOP remote-workstation API scaffold.
 * This is a secure-by-default placeholder, NOT a cloud provider integration.
 * No machine is created and no money can be spent by this server.
 */
import http from "node:http";

const PORT = Number(process.env.PORT || 8787);
const API_TOKEN = process.env.API_TOKEN || "";
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN || "";
const paidProvisioningEnabled = process.env.ALLOW_PAID_PROVISIONING === "true";

function send(res, status, data) {
  res.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
    "x-content-type-options": "nosniff"
  });
  res.end(JSON.stringify(data));
}

const server = http.createServer((req, res) => {
  if (ALLOWED_ORIGIN && req.headers.origin === ALLOWED_ORIGIN) {
    res.setHeader("access-control-allow-origin", ALLOWED_ORIGIN);
    res.setHeader("vary", "Origin");
    res.setHeader("access-control-allow-headers", "authorization,content-type");
    res.setHeader("access-control-allow-methods", "GET,POST,OPTIONS");
  }
  if (req.method === "OPTIONS") return send(res, 204, {});
  if (req.url === "/api/health" && req.method === "GET") {
    return send(res, 200, {
      service: "APOCALYPSE DESKTOP remote API",
      status: "scaffold-only",
      providerConnected: false,
      paidProvisioningEnabled: false
    });
  }
  if (!API_TOKEN || req.headers.authorization !== `Bearer ${API_TOKEN}`) {
    return send(res, 401, { error: "Unauthorized" });
  }
  if (req.url === "/api/providers" && req.method === "GET") {
    return send(res, 200, {
      providers: [],
      message: "No provider adapter configured. No cloud account is connected."
    });
  }
  if (req.url === "/api/sessions" && req.method === "GET") {
    return send(res, 200, { sessions: [], message: "No remote sessions exist." });
  }
  if (req.url === "/api/sessions" && req.method === "POST") {
    return send(res, 503, {
      error: "Provisioning is not implemented.",
      paidProvisioningEnabled,
      requires: [
        "A selected provider and region",
        "A reviewed price estimate and maximum spending limit",
        "Explicit user approval",
        "A provider adapter with secure credentials",
        "Session stop and automatic idle-shutdown controls"
      ]
    });
  }
  return send(res, 404, { error: "Not found" });
});

server.listen(PORT, () => {
  console.log(`APOCALYPSE remote API scaffold listening on ${PORT}`);
});
