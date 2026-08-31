import { BASE_URL } from "./config";
import { getToken, deleteToken } from "./storage";

const TOKEN_KEY = "mentra_token";

let onUnauthorized = null;
// AuthContext registers a callback here so a 401 anywhere can force a
// logout/redirect without every call site needing to know about auth state.
export function setUnauthorizedHandler(handler) {
  onUnauthorized = handler;
}

async function request(path, { method = "GET", body } = {}) {
  const token = await getToken(TOKEN_KEY);

  const response = await fetch(`${BASE_URL}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  if (response.status === 401) {
    await deleteToken(TOKEN_KEY);
    if (onUnauthorized) onUnauthorized();
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || "Something went wrong");
  }
  return data;
}

export const apiGet = (path) => request(path);
export const apiPost = (path, body) => request(path, { method: "POST", body });
export const apiPatch = (path, body) => request(path, { method: "PATCH", body });
export const apiPut = (path, body) => request(path, { method: "PUT", body });
export const apiDelete = (path) => request(path, { method: "DELETE" });

// Multipart upload — deliberately skips the JSON request() path above: no
// Content-Type header (fetch sets the multipart boundary itself) and no
// JSON.stringify on the body.
export async function apiUpload(path, formData) {
  const token = await getToken(TOKEN_KEY);

  const response = await fetch(`${BASE_URL}${path}`, {
    method: "POST",
    headers: {
      "bypass-tunnel-reminder": "1",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: formData,
  });

  if (response.status === 401) {
    await deleteToken(TOKEN_KEY);
    if (onUnauthorized) onUnauthorized();
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || "Upload failed");
  }
  return data;
}

export { TOKEN_KEY };
