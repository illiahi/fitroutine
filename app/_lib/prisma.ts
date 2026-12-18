// Prisma와 PostgreSQL을 연결하기 위한 어댑터
import { PrismaPg } from "@prisma/adapter-pg";

// schema.prisma를 기반으로 자동 생성된 Prisma Client
import { PrismaClient } from "@/generated/prisma/client";

// PostgreSQL 연결 설정 및 Prisma Client 인스턴스 생성
const createPrismaClient = () => {
  // .env에 등록된 애플리케이션용 DB 접속 정보 가져오기
  // fitroutine_app 계정을 사용
  const connectionString = process.env.DATABASE_URL;

  // DB 접속 정보가 설정되어 있지 않은 경우 오류 발생
  if (!connectionString) {
    throw new Error("DATABASE_URL is not defined");
  }

  // PostgreSQL 접속 정보를 기반으로 데이터베이스 어댑터 생성
  const adapter = new PrismaPg({ connectionString });

  // 생성한 어댑터를 Prisma Client에 전달하여 인스턴스 생성
  return new PrismaClient({ adapter });
};

/**
 * Next.js 개발 환경에서 Hot Reload로 인해
 * Prisma Client가 중복 생성되는 것을 방지하기 위한 전역 객체 설정
 *
 * 전역 객체에 prisma 속성을 사용할 수 있도록 TypeScript 타입 확장
 */
const globalForPrisma = globalThis as typeof globalThis & {
  prisma?: PrismaClient;
};

/**
 * 프로젝트 전체에서 공통으로 사용할 Prisma Client
 *
 * 기존 인스턴스가 존재하면 재사용하고,
 * 존재하지 않으면 새로운 인스턴스를 생성
 */
export const prisma = globalForPrisma.prisma ?? createPrismaClient();

// 운영 환경을 제외한 환경에서는 생성한 인스턴스를 전역 객체에 저장
// Hot Reload 시 기존 인스턴스를 재사용하여 불필요한 DB 연결 증가 방지
if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
