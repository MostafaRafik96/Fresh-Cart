
import { DefaultSession, DefaultUser } from "next-auth";
import { DefaultJWT } from "next-auth/jwt";

declare module "next-auth" {
  interface User extends DefaultUser {
    tokenFromBackEnd?: string;
  }

  interface Session {
    user: DefaultSession["user"];
    tokenFromBackEnd?: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT extends DefaultJWT {
    tokenFromBackEnd?: string;
  }
}