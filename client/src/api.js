const RAW_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const BASE = RAW_BASE.replace(/\/+$/, "").replace(/\/api\/+$/, "") + "/api";

export function getToken() {
return localStorage.getItem("pfm_token");
}

export function setToken(t) {
t
? localStorage.setItem("pfm_token", t)
: localStorage.removeItem("pfm_token");
}

export async function api(path, options = {}) {
const headers = {
"Content-Type": "application/json",
...(options.headers || {})
};

const token = getToken();

if (token) {
  headers.Authorization = "Bearer " + token;
}

const res = await fetch(`${BASE}${path}`, {
...options,
headers
});

const data = await res.json().catch(() => ({
message: "Unexpected server response"
}));

if (!res.ok) {
throw new Error(data.message || "Request failed");
}

return data;
}