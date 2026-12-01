import { encrypt, decrypt } from "./crypto";
import { db } from "./db";
import { log } from "./logger";

export const SCOPES = [
  "openid",
  "email",
  "profile",
  "https://www.googleapis.com/auth/gmail.readonly",
  "https://www.googleapis.com/auth/gmail.modify",
  "https://www.googleapis.com/auth/gmail.send",
  "https://www.googleapis.com/auth/gmail.settings.basic"
];

export function authUrl(clientId: string, redirectUri: string, state: string) {
  // FORCE OVERRIDE: Ensure redirect URI is always absolute localhost for development
  const fixedRedirect = "http://localhost:3000/api/callback";
  const u = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  u.searchParams.set("client_id", clientId);
  u.searchParams.set("redirect_uri", fixedRedirect);
  u.searchParams.set("response_type", "code");
  u.searchParams.set("scope", SCOPES.join(" "));
  u.searchParams.set("access_type", "offline");
  u.searchParams.set("prompt", "consent");
  u.searchParams.set("include_granted_scopes", "true");
  u.searchParams.set("state", state);
  return u.toString();
}

type TokenRes = {
  access_token: string;
  refresh_token?: string;
  expires_in: number;
  scope: string;
};

export async function exchangeCode(code: string, redirectUri: string): Promise<TokenRes> {
  const fixedRedirect = "http://localhost:3000/api/callback";
  const r = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      code,
      client_id: process.env.GOOGLE_CLIENT_ID!,
      client_secret: process.env.GOOGLE_CLIENT_SECRET!,
      redirect_uri: fixedRedirect,
      grant_type: "authorization_code"
    })
  });
  if (!r.ok) throw new Error("token exchange " + r.status + ": " + (await r.text()));
  return r.json();
}

export async function userinfo(accessToken: string) {
  const r = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
    headers: { authorization: "Bearer " + accessToken }
  });
  if (!r.ok) throw new Error("userinfo " + r.status);
  return r.json() as Promise<{ email: string; sub: string }>;
}

export async function refreshGrant(grantId: string) {
  const grant = await db.googleGrant.findUnique({ where: { id: grantId } });
  if (!grant || grant.dead) return;

  const r = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      refresh_token: decrypt(grant.refreshToken),
      client_id: process.env.GOOGLE_CLIENT_ID!,
      client_secret: process.env.GOOGLE_CLIENT_SECRET!,
      grant_type: "refresh_token"
    })
  });

  if (!r.ok) {
    const body = await r.text();
    if (body.includes("invalid_grant")) {
      await db.googleGrant.update({ where: { id: grantId }, data: { dead: true } });
      await db.application.update({ where: { id: grant.applicationId }, data: { status: "token_dead" } });
      await db.event.create({
        data: { applicationId: grant.applicationId, type: "token_dead", meta: { body } }
      });
      log.warn({ grantId, body }, "grant dead");
    }
    return;
  }

  const j: TokenRes = await r.json();
  await db.googleGrant.update({
    where: { id: grantId },
    data: {
      accessToken: encrypt(j.access_token),
      expiresAt: new Date(Date.now() + j.expires_in * 1000),
      lastRefreshAt: new Date(),
      ...(j.refresh_token ? { refreshToken: encrypt(j.refresh_token) } : {})
    }
  });
}
