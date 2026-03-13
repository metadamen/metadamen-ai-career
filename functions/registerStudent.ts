import { createClientFromRequest } from 'npm:@base44/sdk@0.8.20';

const JWT_SECRET = Deno.env.get("JWT_SECRET") || "metadomain_secret_key_change_me";

async function signJWT(payload) {
  const header = btoa(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const body = btoa(JSON.stringify({ ...payload, iat: Math.floor(Date.now() / 1000), exp: Math.floor(Date.now() / 1000) + 86400 }));
  const data = `${header}.${body}`;
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(JWT_SECRET), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(data));
  const sigB64 = btoa(String.fromCharCode(...new Uint8Array(sig))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=/g, "");
  return `${data}.${sigB64}`;
}

async function hashPassword(password) {
  const hashBuffer = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(password));
  return Array.from(new Uint8Array(hashBuffer)).map(b => b.toString(16).padStart(2, "0")).join("");
}

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const { fullName, email, phone, college, password } = await req.json();

    if (!fullName || !email || !phone || !password) {
      return Response.json({ error: "Required fields missing" }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return Response.json({ error: "Invalid email format" }, { status: 400 });
    }

    const existing = await base44.asServiceRole.entities.Student.filter({ email });
    if (existing.length > 0) {
      return Response.json({ error: "Email already registered. Please sign in." }, { status: 409 });
    }

    const password_hash = await hashPassword(password);

    // Detect super admin email
    const isSuperAdmin = email.toLowerCase() === "contact@metadamen.com";
    const role = isSuperAdmin ? "super_admin" : "user";

    const student = await base44.asServiceRole.entities.Student.create({
      full_name: fullName,
      email,
      phone,
      college: college || "",
      password_hash,
      role,
      is_guest: false,
      is_first_dashboard_visit: true,
    });

    const token = await signJWT({ user_id: student.id, role: student.role, email: student.email });

    return Response.json({
      success: true,
      token,
      role: student.role,
      fullName: student.full_name,
      email: student.email,
      isGuest: false,
      isFirstDashboardVisit: true,
      isSuperAdmin,
    }, { status: 201 });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});