import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "E-mail", type: "email" },
        password: { label: "Senha", type: "password" },
      },
      async authorize(credentials) {
        // Dados fictícios para demo. Substitua por banco de dados real.
        const users = [
          {
            id: "1",
            email: "demo@renatapialarissi.com",
            password: "demo123",
            name: "Cliente Demo",
          },
        ];

        const user = users.find((u) => u.email === credentials?.email);

        if (user && user.password === credentials?.password) {
          return {
            id: user.id,
            email: user.email,
            name: user.name,
          };
        }

        throw new Error("E-mail ou senha inválidos");
      },
    }),
  ],
  pages: {
    signIn: "/login",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      session.user.id = token.id;
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
});

export { handler as GET, handler as POST };
