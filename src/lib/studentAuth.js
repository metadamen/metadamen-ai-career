export function getStoredAuthUser() {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem("auth_user");
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function getStoredAuthUserId() {
  const u = getStoredAuthUser();
  return u?.user_id || u?.id || u?.email || null;
}

export function getStoredAuthEmail() {
  const u = getStoredAuthUser();
  return u?.email || null;
}

