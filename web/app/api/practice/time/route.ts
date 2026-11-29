import { saveActiveTime } from "@/app/practice/actions";

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin || origin !== new URL(request.url).origin) return new Response(null, { status: 403 });
  let body: unknown;
  try { body = await request.json(); } catch { return new Response(null, { status: 400 }); }
  if (!body || typeof body !== "object" || !("attemptId" in body) || !("activeMs" in body) || typeof body.attemptId !== "string" || typeof body.activeMs !== "number") return new Response(null, { status: 400 });
  const reset = "reset" in body && body.reset === true;
  await saveActiveTime(body.attemptId, Math.floor(body.activeMs), reset);
  return new Response(null, { status: 204 });
}
