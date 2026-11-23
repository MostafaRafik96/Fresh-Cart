import { decode } from "next-auth/jwt";
import { cookies } from "next/headers";

export async function getMyToken() {
  const myCookies = await cookies();

  const cookieName =
    myCookies.get("__Secure-next-auth.session-token")?.name ??
    "next-auth.session-token";

  const tokenFromCookies = myCookies.get(cookieName)?.value;
  console.log("tokenFromCookies",tokenFromCookies)

  if (!tokenFromCookies) return null;

  const myTokenAfterDecoded = await decode({
    token: tokenFromCookies,
    secret: process.env.NEXTAUTH_SECRET!,
  });
  console.log("myTokenAfterDecoded",myTokenAfterDecoded)

  return myTokenAfterDecoded?.tokenFromBackEnd;
}