// Better Auth에서 제공하는 React용 인증 클라이언트 생성 함수
import { createAuthClient } from "better-auth/react";

// 클라이언트에서 로그인, 로그아웃, 세션 조회 등에 사용할 인증 클라이언트
export const authClient = createAuthClient();
