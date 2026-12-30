const ALLOWED_ORIGIN = "https://njokutochukwu1998-byte.github.io";

function corsHeaders(origin) {
  return {
    "Access-Control-Allow-Origin": origin === ALLOWED_ORIGIN ? ALLOWED_ORIGIN : "null",
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Access-Control-Allow-Headers": "Accept, x-oddsbridge-access",
    "Vary": "Origin",
    "Cache-Control": "no-store"
  };
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const headers = corsHeaders(origin);
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers });
    if (origin !== ALLOWED_ORIGIN) return Response.json({ error: "Origin not allowed." }, { status: 403, headers });

    const url = new URL(request.url);
    if (request.method !== "GET" || url.pathname !== "/api/odds") {
      return Response.json({ error: "Not found." }, { status: 404, headers });
    }
    if (!env.ODDSRELAY_KEY || !env.ODDSBRIDGE_ACCESS_CODE) {
      return Response.json({ error: "Server secrets are not configured." }, { status: 503, headers });
    }
    const supplied = request.headers.get("x-oddsbridge-access") || "";
    if (supplied !== env.ODDSBRIDGE_ACCESS_CODE) {
      return Response.json({ error: "Incorrect private access code." }, { status: 401, headers });
    }

    try {
      const upstream = await fetch(
        "https://api.oddsrelay.io/v2/odds/raw?region=ng&sports=soccer&markets=h2h&includeLinks=true",
        { headers: { "x-api-key": env.ODDSRELAY_KEY, "Accept": "application/json" } }
      );
      return new Response(await upstream.text(), {
        status: upstream.status,
        headers: {
          ...headers,
          "Content-Type": upstream.headers.get("Content-Type") || "application/json; charset=utf-8"
        }
      });
    } catch {
      return Response.json({ error: "The secure proxy could not reach OddsRelay." }, { status: 502, headers });
    }
  }
};
