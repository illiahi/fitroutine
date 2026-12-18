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
});
