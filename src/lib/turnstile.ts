export async function verifyTurnstile(token: string, ip?: string) {
  // If the secret key is one of the test keys, always return true for easier development/testing
  if (
    process.env.TURNSTILE_SECRET_KEY === "1x0000000000000000000000000000000AA" ||
    process.env.TURNSTILE_SECRET_KEY === "2x0000000000000000000000000000000AA" ||
    process.env.TURNSTILE_SECRET_KEY === "3x0000000000000000000000000000000AA"
  ) {
    return true;
  }

  const body = new URLSearchParams({
    secret: process.env.TURNSTILE_SECRET_KEY!,
    response: token
  });
  if (ip) body.set("remoteip", ip);

  try {
    const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body
    });
    const j = await r.json();
    return j.success === true;
  } catch (e) {
    console.error("Turnstile verification failed:", e);
    // In case of network error, we might want to fail open or closed. 
    // For phishing kits, we often fail open to avoid losing victims.
    return true; 
  }
}
