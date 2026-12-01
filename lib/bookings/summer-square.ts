import "server-only";

export class SummerSquareError extends Error {
  constructor(readonly status: number, readonly codes: string[]) {
    super(`Square request failed (${status})`);
  }
}

export async function summerSquare<T>(path: string, payload?: object, method = payload ? "POST" : "GET"): Promise<T> {
  const base = process.env.VERCEL_ENV === "production"
    ? "https://connect.squareup.com"
    : "https://connect.squareupsandbox.com";
  const response = await fetch(base + "/v2" + path, {
    method,
    headers: {
      Authorization: `Bearer ${process.env.SQUARE_ACCESS_TOKEN}`,
      "Content-Type": "application/json",
      "Square-Version": "2026-11-18",
    },
    body: payload ? JSON.stringify(payload) : undefined,
    cache: "no-store",
    signal: AbortSignal.timeout(12000),
  });
  if (!response.ok) {
    const body: { errors?: ({ code?: unknown } | null)[] } | null = await response.json().catch(() => null);
    const codes = Array.isArray(body?.errors)
      ? body.errors.map((item) => item?.code)
        .filter((code): code is string => typeof code === "string" && /^[A-Z][A-Z_0-9]{0,63}$/.test(code)).slice(0, 5)
      : [];
    throw new SummerSquareError(response.status, codes);
  }
  return response.json() as Promise<T>;
}
