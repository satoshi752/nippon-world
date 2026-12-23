const cityIds = new Set(["tokyo", "kyoto", "osaka", "sapporo", "kamakura", "kobe", "nara", "hiroshima", "fukuoka"]);
const currencies = new Set(["JPY", "USD", "EUR", "RUB"]);
const allowedOrigins = new Set(["https://satoshi752.github.io", "http://127.0.0.1:4173", "http://localhost:4173"]);
const cors = (origin: string | null) => ({
  "Access-Control-Allow-Origin": origin || "https://satoshi752.github.io",
  "Access-Control-Allow-Headers": "apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Max-Age": "86400",
  "Vary": "Origin",
});
const json = (body: unknown, status: number, origin: string | null) => new Response(JSON.stringify(body), {
  status,
  headers: { ...cors(origin), "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
});

function clientKeys(): string[] {
  const keys: string[] = [];
  try {
    keys.push(...Object.values(JSON.parse(Deno.env.get("SUPABASE_PUBLISHABLE_KEYS") || "{}"))
      .filter((value): value is string => typeof value === "string"));
  } catch { /* use legacy anon key if present */ }
  const legacy = Deno.env.get("SUPABASE_ANON_KEY");
  if (legacy) keys.push(legacy);
  return keys;
}

function validPayload(value: unknown): Record<string, unknown> | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const input = value as Record<string, unknown>;
  const route = Array.isArray(input.route)
    ? [...new Set(input.route.filter((id): id is string => typeof id === "string" && cityIds.has(id)))].slice(0, 9) : [];
  const places = Array.isArray(input.places)
    ? [...new Set(input.places.filter((item): item is string => typeof item === "string" &&
      /^(?:(?:tokyo|kyoto|osaka|sapporo|kamakura|kobe|nara|hiroshima|fukuoka)-[0-2]|spot:(?:tokyo|kyoto|osaka|sapporo|kamakura|kobe|nara|hiroshima|fukuoka):[a-z0-9-]{1,64})$/.test(item)))].slice(0, 36) : [];
  const checks = Array.isArray(input.checks)
    ? [...new Set(input.checks.filter((item): item is number => Number.isInteger(item) && item >= 0 && item < 50))].slice(0, 50) : [];
  const currency = typeof input.currency === "string" && currencies.has(input.currency) ? input.currency : "JPY";
  const rate = typeof input.rate === "number" && Number.isFinite(input.rate) ? Math.min(1_000_000, Math.max(.0001, input.rate)) : 1;
  const days = typeof input.days === "number" && Number.isFinite(input.days) ? Math.min(60, Math.max(1, Math.round(input.days))) : 7;
  const payload = { version: 1, route, places, checks, currency, rate, days };
  return new TextEncoder().encode(JSON.stringify(payload)).length <= 8192 ? payload : null;
}

function mergeTripPayload(baseValue: unknown, localValue: unknown, remoteValue: unknown) {
  const base = validPayload(baseValue) || validPayload({})!;
  const local = validPayload(localValue) || validPayload({})!;
  const remote = validPayload(remoteValue) || validPayload({})!;
  const merged: Record<string, unknown> = { version: 1 };
  const conflicts: string[] = [];
  for (const key of ["route", "places", "checks"]) {
    const before = base[key] as unknown[];
    const ours = local[key] as unknown[];
    const theirs = remote[key] as unknown[];
    const localChanged = JSON.stringify(ours) !== JSON.stringify(before);
    const remoteChanged = JSON.stringify(theirs) !== JSON.stringify(before);
    if (localChanged && remoteChanged) {
      merged[key] = [...new Set([...ours, ...theirs])];
      if (JSON.stringify(ours) !== JSON.stringify(theirs)) conflicts.push(key);
    } else merged[key] = localChanged ? ours : theirs;
  }
  for (const key of ["currency", "rate", "days"]) {
    const localChanged = local[key] !== base[key];
    const remoteChanged = remote[key] !== base[key];
    if (localChanged && remoteChanged && local[key] !== remote[key]) conflicts.push(key);
    merged[key] = localChanged ? local[key] : remote[key];
  }
  return { payload: validPayload(merged)!, conflicts };
}

Deno.serve(async (request: Request) => {
  const origin = request.headers.get("origin");
  if (origin && !allowedOrigins.has(origin)) return json({ error: "Origin not allowed." }, 403, origin);
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors(origin) });
  if (request.method !== "POST") return json({ error: "Method not allowed." }, 405, origin);
  if (!clientKeys().includes(request.headers.get("apikey") || "")) return json({ error: "Invalid public key." }, 401, origin);

  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || (() => {
    try { return JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") || "{}").default || ""; }
    catch { return ""; }
  })();
  const baseUrl = Deno.env.get("SUPABASE_URL");
  if (!serviceKey || !baseUrl) return json({ error: "Trip storage unavailable." }, 503, origin);

  let body: Record<string, unknown>;
  try {
    const raw = await request.text();
    if (new TextEncoder().encode(raw).length > 12000) return json({ error: "Request too large." }, 413, origin);
    body = JSON.parse(raw);
  } catch { return json({ error: "Invalid JSON." }, 400, origin); }

  const action = body.action;
  const id = typeof body.id === "string" ? body.id : "";
  if (action !== "create" && !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(id)) {
    return json({ error: "Invalid trip link." }, 400, origin);
  }
  const rest = baseUrl + "/rest/v1/nippon_trip_shares";
  const headers = { apikey: serviceKey, Authorization: `Bearer ${serviceKey}`, "Content-Type": "application/json", Prefer: "return=representation" };
  const expiresAt = new Date(Date.now() + 180 * 86400_000).toISOString();

  if (action === "create") {
    const payload = validPayload(body.payload);
    if (!payload) return json({ error: "Invalid trip data." }, 400, origin);
    const tripId = crypto.randomUUID();
    const response = await fetch(rest, { method: "POST", headers, body: JSON.stringify({ trip_id: tripId, payload, expires_at: expiresAt }) });
    if (!response.ok) return json({ error: "Could not save this trip." }, 502, origin);
    return json({ id: tripId, payload, updated_at: new Date().toISOString(), expires_at: expiresAt }, 201, origin);
  }

  const endpoint = `${rest}?trip_id=eq.${encodeURIComponent(id)}&select=trip_id,payload,updated_at,expires_at`;
  if (action === "read") {
    const response = await fetch(endpoint, { headers });
    if (!response.ok) return json({ error: "Could not load this trip." }, 502, origin);
    const rows = await response.json();
    if (!rows[0] || Date.parse(rows[0].expires_at) <= Date.now()) return json({ error: "This trip link has expired." }, 404, origin);
    return json(rows[0], 200, origin);
  }
  if (action === "update") {
    const payload = validPayload(body.payload);
    if (!payload) return json({ error: "Invalid trip data." }, 400, origin);
    const basePayload = body.base_payload ? validPayload(body.base_payload) : null;
    for (let attempt = 0; attempt < 4; attempt++) {
      const currentResponse = await fetch(endpoint, { headers });
      if (!currentResponse.ok) return json({ error: "Could not load this trip for syncing." }, 502, origin);
      const currentRows = await currentResponse.json();
      const current = currentRows[0];
      if (!current || Date.parse(current.expires_at) <= Date.now()) return json({ error: "This trip link has expired." }, 404, origin);
      const merge = basePayload ? mergeTripPayload(basePayload, payload, current.payload) : { payload, conflicts: [] };
      const conditionalEndpoint = `${endpoint}&updated_at=eq.${encodeURIComponent(current.updated_at)}`;
      const nextUpdatedAt = new Date(Math.max(Date.now(), Date.parse(current.updated_at) + 1)).toISOString();
      const response = await fetch(conditionalEndpoint, { method: "PATCH", headers, body: JSON.stringify({ payload: merge.payload, updated_at: nextUpdatedAt, expires_at: expiresAt }) });
      if (!response.ok) return json({ error: "Could not sync this trip." }, 502, origin);
      const rows = await response.json();
      if (rows[0]) return json({ ...rows[0], merged: JSON.stringify(merge.payload) !== JSON.stringify(payload), conflicts: merge.conflicts }, 200, origin);
    }
    return json({ error: "The trip changed at the same time. Please retry sync." }, 409, origin);
  }
  return json({ error: "Unknown action." }, 400, origin);
});

