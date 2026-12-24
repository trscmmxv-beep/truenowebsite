// Spam protection for the three website forms. No test puzzle for visitors, no keys.
// The messages can only ever go to the owner's own address, so the worst case is a junk email.
const MIN_SECONDS = 3;

/** Returns why a message is refused, or null when it may pass. */
export async function refuse(request: Request, env: Env, guard: unknown): Promise<string | null> {
  // Only our own page may send a form.
  if (request.headers.get("Origin") !== new URL(request.url).origin) return "other site";

  const { trap, seconds } = (guard ?? {}) as { trap?: unknown; seconds?: unknown };
  if (trap !== "") return "hidden box filled";
  if (typeof seconds !== "number" || !(seconds >= MIN_SECONDS)) return "too fast";

  const visitor = request.headers.get("CF-Connecting-IP") ?? "unknown";
  const { success } = await env.FORM_LIMIT.limit({ key: visitor });
  return success ? null : "too many messages";
}
