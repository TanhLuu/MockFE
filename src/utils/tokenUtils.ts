import { decodeToken, type JwtPayload } from "./jwtHelper";

export { decodeToken };
export type { JwtPayload };

/** Id (GUID) of the signed-in user, taken from the access token. */
export const getCurrentUserId = (): string | null => {
  const token = localStorage.getItem("accessToken");
  return token ? decodeToken(token)?.sub ?? null : null;
};
