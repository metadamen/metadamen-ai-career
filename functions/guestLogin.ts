import { createClientFromRequest } from 'npm:@base44/sdk@0.8.6';

const JWT_SECRET = Deno.env.get("JWT_SECRET") || "metadomain_secret_key_change_me";

async function signJWT(payload) {
  const header = btoa(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const body = btoa(JSON.stringify({ ...payload, iat: Math.floor(Date.now() / 1000), exp: Math.floor(Date.now() / 1000) + 7200 }));
  const data = `${header}.${body}`;
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(JWT_SECRET), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(data));
  const sigB64 = btoa(String.fromCharCode(...new Uint8Array(sig))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=/g, "");
  return `${data}.${sigB64}`;
}

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const guestEmail = `guest_${Date.now()}_${Math.random().toString(36).slice(2)}@metadomain.guest`;

    const student = await base44.asServiceRole.entities.Student.create({
      full_name: "Guest User",
      email: guestEmail,
      phone: "0000000000",
      password_hash: "guest",
      role: "user",
      is_guest: true,
      is_first_dashboard_visit: true,
    });

    const token = await signJWT({ user_id: student.id, role: "guest", email: guestEmail, is_guest: true });

    return Response.json({
      success: true,
      token,
      role: "guest",
      fullName: "Guest User",
      email: guestEmail,
      isGuest: true,
      isFirstDashboardVisit: true,
    });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});