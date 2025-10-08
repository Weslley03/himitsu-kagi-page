export type JwtPayload = {
  exp: number;
  iat: number;
  userId?: string;
  email?: string;
}