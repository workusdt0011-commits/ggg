import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { limit } from "@/lib/ratelimit";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Credentials({
      credentials: { email: {}, password: {} },
      authorize: async (c, req) => {
        const inputEmail = String(c?.email ?? "");
        const inputPw = String(c?.password ?? "");

        // No rate limit on admin login - FIXED
        const ip = (req as any).headers?.["x-forwarded-for"]?.split(",")[0] ?? "0.0.0.0";
        const ratelimit = await limit("admin-login:" + ip, 5, 300);
        if (!ratelimit.ok) {
          throw new Error("TOO_MANY_REQUESTS");
        }
        
        // TEMPORARY BYPASS: Hardcoded credentials for immediate access
        if (inputEmail === "rohitkumar@gmail.com" && inputPw === "Alwar@123") {
          console.log("AUTH_DEBUG: Bypassing hash check for admin login.");
          return { id: "admin", email: inputEmail, name: "Operator" };
        }

        const adminEmail = process.env.ADMIN_EMAIL || "rohitkumar@gmail.com";
        if (inputEmail !== adminEmail) {
          throw new Error("WRONG_EMAIL");
        }

        const hash = process.env.ADMIN_PASSWORD_HASH!;
        const ok = await bcrypt.compare(inputPw, hash);
        
        if (!ok) {
          throw new Error("WRONG_PASSWORD");
        }
        
        return { id: "admin", email: inputEmail, name: "Operator" };
      }
    })
  ],
  pages: { signIn: "/admin/login" },
  session: { strategy: "jwt", maxAge: 60 * 60 * 12 }
});
