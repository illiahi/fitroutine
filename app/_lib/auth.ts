// Better Auth 인증 라이브러리
import { betterAuth } from "better-auth";

// Better Auth와 Prisma를 연결하기 위한 어댑터
import { prismaAdapter } from "better-auth/adapters/prisma";

// 공통으로 사용하는 Prisma Client 인스턴스
import { prisma } from "./prisma";

// Better Auth 인증 설정
export const auth = betterAuth({
  appName: "FitRoutine",
  baseURL: process.env.BETTER_AUTH_URL,
  basePath: "/api/auth",
  secret: process.env.BETTER_AUTH_SECRET,
  // Better Auth와 Prisma 연동
  database: prismaAdapter(prisma, {
    // 사용할려는 데이터베이스 종류 지정
    provider: "postgresql",
  }),
  // 소셜 로그인 제공자 설정
  socialProviders: {
    // Google OAuth 로그인 설정
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    },
  },
  session: {
    expiresIn: 60 * 60 * 24 * 3,
    updateAge: 60 * 60 * 12,
  },
});
