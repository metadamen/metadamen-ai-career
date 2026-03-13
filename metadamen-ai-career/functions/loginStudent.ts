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
    const { email, password } = await req.json();

    if (!email || !password) {
      return Response.json({ error: "Email and password required" }, { status: 400 });
    }

    const students = await base44.asServiceRole.entities.Student.filter({ email });
    if (students.length === 0) {
      return Response.json({ error: "Invalid email or password" }, { status: 401 });
    }

    const student = students[0];
    const inputHash = await hashPassword(password);

    if (inputHash !== student.password_hash) {
      return Response.json({ error: "Invalid email or password" }, { status: 401 });
    }

    const token = await signJWT({ user_id: student.id, role: student.role, email: student.email });

    return Response.json({
      success: true,
      token,
      role: student.role,
      fullName: student.full_name,
      email: student.email,
      isGuest: student.is_guest || false,
      isFirstDashboardVisit: student.is_first_dashboard_visit !== false,
    });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});