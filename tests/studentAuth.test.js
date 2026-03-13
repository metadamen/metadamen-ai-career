import test from "node:test";
import assert from "node:assert/strict";

import { getStoredAuthEmail, getStoredAuthUser, getStoredAuthUserId } from "../src/lib/studentAuth.js";

test("studentAuth returns null when window is missing", () => {
  const prev = globalThis.window;
  try {
    // Ensure `window` is not defined
    // eslint-disable-next-line no-undef
    delete globalThis.window;
    assert.equal(getStoredAuthUser(), null);
    assert.equal(getStoredAuthUserId(), null);
    assert.equal(getStoredAuthEmail(), null);
  } finally {
    globalThis.window = prev;
  }
});

test("studentAuth reads id/email from auth_user localStorage", () => {
  const prev = globalThis.window;
  try {
    globalThis.window = {
      localStorage: {
        getItem: (key) => {
          if (key !== "auth_user") return null;
          return JSON.stringify({ user_id: "stu_123", email: "a@b.com" });
        },
      },
    };
    assert.deepEqual(getStoredAuthUser(), { user_id: "stu_123", email: "a@b.com" });
    assert.equal(getStoredAuthUserId(), "stu_123");
    assert.equal(getStoredAuthEmail(), "a@b.com");
  } finally {
    globalThis.window = prev;
  }
});

