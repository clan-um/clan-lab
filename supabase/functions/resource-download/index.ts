import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function toHex(bytes: ArrayBuffer): string {
  return [...new Uint8Array(bytes)]
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

function equalHex(left: string, right: string): boolean {
  if (!/^[a-f0-9]{64}$/i.test(left) || !/^[a-f0-9]{64}$/i.test(right)) {
    return false;
  }
  let mismatch = 0;
  for (let i = 0; i < 64; i += 1) {
    mismatch |= left.toLowerCase().charCodeAt(i) ^ right.toLowerCase().charCodeAt(i);
  }
  return mismatch === 0;
}

Deno.serve(async (request) => {
  if (request.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (request.method !== "POST") {
    return Response.json({ error: "Method not allowed" }, {
      status: 405,
      headers: corsHeaders,
    });
  }

  const expectedHash = Deno.env.get("RESOURCE_CODE_SHA256") ?? "";
  const projectUrl = Deno.env.get("SUPABASE_URL") ?? "";
  const secretKeys = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") ?? "{}");
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ??
    Object.values(secretKeys).find((value) => typeof value === "string");

  if (!expectedHash || !projectUrl || typeof serviceKey !== "string") {
    return Response.json({ error: "Service is not configured" }, {
      status: 503,
      headers: corsHeaders,
    });
  }

  let code = "";
  try {
    const body = await request.json();
    code = typeof body.code === "string" ? body.code.trim() : "";
  } catch {
    return Response.json({ error: "Invalid request" }, {
      status: 400,
      headers: corsHeaders,
    });
  }

  const actualHash = toHex(await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(code),
  ));

  if (!code || !equalHex(actualHash, expectedHash)) {
    return Response.json({ error: "Invalid access code" }, {
      status: 401,
      headers: corsHeaders,
    });
  }

  const supabase = createClient(projectUrl, serviceKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  const resourceCandidates = [
    "20261012170706220_9E3746_GRDN.jpg",
    "20261012170706220_9E3746_GRDN.jpeg",
    "20261012170706220_9E3746_GRDN.JPG",
    "20261012170706220_9E3746_GRDN.JPEG",
    "20261012170706220_9E3746_GRDN",
  ];
  let signedUrl = "";
  for (const filePath of resourceCandidates) {
    const { data, error } = await supabase.storage
      .from("clan-resources")
      .createSignedUrl(filePath, 60, { download: true });
    if (!error && data?.signedUrl) {
      signedUrl = data.signedUrl;
      break;
    }
  }

  if (!signedUrl) {
    return Response.json({ error: "Download is unavailable" }, {
      status: 503,
      headers: corsHeaders,
    });
  }

  return Response.json({ signedUrl }, {
    headers: { ...corsHeaders, "Cache-Control": "no-store" },
  });
});
