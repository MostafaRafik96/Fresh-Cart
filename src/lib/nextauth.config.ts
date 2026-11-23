import axios from "axios";
import { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const nextAuthConfig: NextAuthOptions = {
  providers: [
    Credentials({
      name: "fresh cart",
      credentials: {
        email: {
          label: "Email",
          type: "email",
          placeholder: "enter your email",
        },
        password: { label: "Password", type: "password" },
      },

      async authorize(credentials) {
        try {
          const { data } = await axios.post(
            "https://ecommerce.routemisr.com/api/v1/auth/signin",
            { email: credentials?.email, password: credentials?.password },
          );

          console.log("resp in next auth", { data });

          return {
            id: data.user.email,
            name: data.user.name,
            email: data.user.email,
            tokenFromBackEnd: data.token,
          };
        } catch (error) {
<<<<<<< HEAD
          console.log("error from nextauth", error);
=======
          console.log("error from Next auth", error);
>>>>>>> 7283a6a9ac5cbea7eae8df7bebe2503fff7ad204
          return null;
        }
      },
    }),
  ],
  callbacks: {
    jwt(params) {
      if (params.user) {
        params.token.tokenFromBackEnd = params.user.tokenFromBackEnd;
      }
      console.log("params in nextauth", params);

      return params.token;
    },
  },
  session: { 
    maxAge: 60 * 60 * 24 

  },
  pages: {
    signIn: "/login",
<<<<<<< HEAD
=======
   
>>>>>>> 7283a6a9ac5cbea7eae8df7bebe2503fff7ad204
  },
};
