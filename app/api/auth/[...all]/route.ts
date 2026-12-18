// Better Auth를 Next.js Route Handler에 연결하기 위한 함수
import { toNextJsHandler } from "better-auth/next-js";

// 프로젝트에서 설정한 Better Auth 인스턴스
import { auth } from "@lib/auth";

// 인증 관련 GET, POST 요청을 Better Auth에 전달
export const { GET, POST } = toNextJsHandler(auth);
