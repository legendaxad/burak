import { Request } from "express";

/**
 * Reads the access token from `Authorization: Bearer <jwt>` (mobile clients) or,
 * when that header is absent, from the existing `accessToken` cookie (web clients).
 * An explicit Bearer header takes precedence over the cookie.
 * This only extracts the token; it is still verified by AuthService.checkAuth.
 */
export const extractAccessToken = (req: Request): string | undefined => {
  const header = req.headers.authorization;
  if (typeof header === "string") {
    const match = /^Bearer\s+(\S+)\s*$/i.exec(header);
    if (match) return match[1];
  }
  const cookieToken = req.cookies?.["accessToken"];
  return typeof cookieToken === "string" && cookieToken
    ? cookieToken
    : undefined;
};
