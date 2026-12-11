import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      retry: 1,
    },
  },
});

export async function sendRequest(endpoint: string, init?: RequestInit) {
  const res = await fetch(
    `${import.meta.env.VITE_SERVER_URL}${endpoint}`,
    init,
  );
  const resData = await res.json();
  if (!res.ok) throw resData;
  return resData;
}

export const requestInit = (method: string, data: any): RequestInit => ({
  method: method,
  headers: { "Content-Type": "application/json" },
  ...(method !== "GET" && { body: JSON.stringify(data) }),
  credentials: "include",
  mode: "cors",
});
