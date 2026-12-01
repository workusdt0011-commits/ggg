import { SignJWT, jwtVerify } from "jose";

const secret = new TextEncoder().encode(process.env.STATE_SECRET!);

export async function signState(applicationId: string, nonce: string) {
  return new SignJWT({ applicationId, nonce })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("10m")
    .sign(secret);
}

export async function verifyState(token: string) {
  const { payload } = await jwtVerify(token, secret);
  return { applicationId: payload.applicationId as string, nonce: payload.nonce as string };
}
