import axios from "axios";
import { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const nextAuthConfig: NextAuthOptions = {
  providers: [
    Credentials({
      name: "fresh cart",
      credentials: {
        email: { label: "Email", type: "email", placeholder: "enter your email" },
        password: { label: "Password", type: "password" },
      },

      async authorize(credentials) {
        try {
          const resp = await axios.post(
            "https://ecommerce.routemisr.com/api/v1/auth/signin",
            { email: credentials?.email, password: credentials?.password },
          );

        

          return {
            id: resp.data.user.email,
            name: resp.data.user.name,
            email: resp.data.user.email,
            tokenFromBackEnd: resp.data.token,
          };
        } catch (error) {
          console.log("error from nextauth", error );
          return null;
        }
      },
    }),
  ],


pages:{
    signIn:"/login"
}

};