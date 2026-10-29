import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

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