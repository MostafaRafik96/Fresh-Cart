import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

<<<<<<< HEAD
export async function proxy(req: NextRequest) {
  const token = await getToken({
    req,
    secret: process.env.NEXTAUTH_SECRET,
  });

  if (!token) {
    const loginUrl = new URL("/login", req.url);
    loginUrl.searchParams.set("callbackUrl", req.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/products/:path*"],
};
=======
export default async function middleware(req : NextRequest) {

const jwt = await getToken({req})

if(jwt == null) {

return NextResponse.redirect(new URL("/login", process.env.NEXTAUTH_URL ?? req.url))

}

return NextResponse.next()

}

export const config={
    //secured paths only with token 
    matcher:["/products"]
}
>>>>>>> 7283a6a9ac5cbea7eae8df7bebe2503fff7ad204
