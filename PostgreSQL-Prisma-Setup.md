# PostgreSQL과 Prisma 7 설정 가이드

FitRoutine의 Next.js, TypeScript, Yarn 환경을 기준으로 정리했다. 명령어는 `package.json`이 있는 프로젝트 최상위 폴더에서 실행한다.

| 지금 하려는 일 | 읽을 곳 |
|---|---|
| 새 프로젝트에 PostgreSQL과 Prisma 처음 설정하기 | 1~9단계 |
| 기존 FitRoutine을 새 컴퓨터에서 실행하기 | 10단계 |
| 테이블이나 컬럼 추가하기 | 11단계 |
| 명령어 찾기 또는 오류 해결하기 | 12~13단계 |

**먼저 기억할 세 가지**

- `schema.prisma`에 원하는 테이블 구조를 작성한다.
- `prisma migrate dev`로 변경 내용을 SQL 파일로 기록하고 개발 DB에 적용한다.
- `prisma generate`로 TypeScript에서 사용할 Prisma Client를 생성한다. Prisma 7에서는 마이그레이션 후 별도로 실행한다.

## 1. PostgreSQL 설치 및 서버 확인

Windows에 [PostgreSQL](https://www.postgresql.org/download/windows/)을 설치한다. 설치 과정에서 지정한 비밀번호와 포트를 기억해 둔다. pgAdmin을 열어 로컬 서버에 접속한다.

| 도구 | 역할 |
|---|---|
| PostgreSQL Server | 데이터를 저장하고 SQL을 실행한다. |
| pgAdmin 4 | 화면에서 DB를 관리하고 SQL을 실행한다. |
| psql | 터미널에서 SQL을 실행한다. |

FitRoutine은 내 컴퓨터를 뜻하는 `localhost`의 `5432` 포트를 사용한다. Next.js와 PostgreSQL은 별도로 실행되므로 Next.js를 시작해도 DB 서버가 자동으로 시작되지는 않는다.

## 2. 데이터베이스 생성 및 접속 권한 확인

pgAdmin에서 **Servers → PostgreSQL → Databases**를 우클릭하고 **Create → Database…**를 선택한다. 이름에 `fitroutine`을 입력하고 소유자를 확인한 뒤 저장한다. 다른 프로젝트라면 원하는 DB 이름을 정하고 이후 연결 문자열에도 같은 이름을 쓴다.

SQL로 만들려면 기존 `postgres` DB의 Query Tool에서 아래 명령을 한 번 실행한다. 화면에서 이미 만들었다면 건너뛴다.

```sql
CREATE DATABASE fitroutine;
```

접속에 사용할 계정이 로그인할 수 있고, 대상 DB에 접속해 `public` 스키마에 테이블을 만들 수 있는지 확인한다. 개발용 `migrate dev`는 변경 이력을 검증할 임시 DB인 Shadow Database도 사용한다. 자동 생성하려면 DB 생성 권한이 필요하다. 권한이 제한된 환경에서는 [별도 Shadow Database 설정](https://www.prisma.io/docs/orm/prisma-migrate/understanding-prisma-migrate/shadow-database)을 참고한다. **실제 데이터를 저장하는 DB를 Shadow Database로 지정하면 데이터가 삭제될 수 있다.**

```text
PostgreSQL 서버 (localhost:5432)
└── fitroutine       프로젝트 데이터베이스
    └── public       테이블 등을 묶어 두는 PostgreSQL 스키마
        └── Tables   이후 마이그레이션으로 생성할 테이블
```

새로 만든 DB의 Query Tool에서 아래 쿼리를 실행해 접속 대상을 확인한다.

```sql
SELECT current_database(), current_schema();
```

기본 설정이면 각각 `fitroutine`, `public`이 나온다. 여기까지는 빈 DB만 준비하면 된다.

## 3. Prisma 패키지 설치

새 Next.js TypeScript 프로젝트가 준비되어 있다고 가정한다. 프로젝트에 맞는 Node.js와 Yarn을 설치한 후 실행한다.

```bash
yarn add -D prisma@7 @types/pg
yarn add @prisma/client@7 @prisma/adapter-pg@7 pg dotenv
```

| 패키지 | 필요한 이유 |
|---|---|
| `prisma` | 스키마 검사, 마이그레이션, 코드 생성 명령을 제공한다. |
| `@prisma/client` | 생성된 Prisma Client를 실행하는 데 필요하다. |
| `@prisma/adapter-pg` | Prisma Client와 PostgreSQL 드라이버를 연결한다. |
| `pg` | Node.js에서 PostgreSQL과 통신한다. |
| `@types/pg` | TypeScript에 드라이버 타입 정보를 제공한다. |
| `dotenv` | CLI 설정에서 환경변수 파일을 읽는다. |

## 4. Prisma 초기화

```bash
yarn prisma init --datasource-provider postgresql
```

초기화 후 아래 파일을 확인한다. 기존 프로젝트에 이미 있다면 다시 초기화하지 않는다.

| 파일 | 설정할 내용 |
|---|---|
| `.env` | DB 주소와 로그인 정보 |
| `prisma.config.ts` | CLI에서 사용할 접속 정보, 스키마와 변경 이력 경로 |
| `prisma/schema.prisma` | DB 종류, 코드 생성 위치, 모델 정의 |

## 5. .env에 접속 정보 작성

연결 문자열의 형식은 `postgresql://사용자명:비밀번호@호스트:포트/DB이름`이다. 아래는 로컬 연습용 예시다. `USERNAME`과 `PASSWORD`를 실제 값으로 바꾼다. 초기화 과정에서 같은 키가 만들어졌다면 기존 값을 교체한다.

```dotenv
DATABASE_URL="postgresql://USERNAME:PASSWORD@localhost:5432/fitroutine"
MIGRATION_DATABASE_URL="postgresql://USERNAME:PASSWORD@localhost:5432/fitroutine"
```

- `DATABASE_URL`은 Next.js 서버가 데이터를 읽고 쓸 때 사용한다.
- `MIGRATION_DATABASE_URL`은 아래 설정에서 Prisma CLI가 사용한다.
- 이 두 환경변수 이름은 FitRoutine의 설정을 따른다. 두 주소가 의도한 DB를 가리키는지 확인한다.
- 비밀번호에 `@`, `#`, `/` 같은 특수문자가 있으면 URL 인코딩한다. 예를 들어 `@`는 `%40`으로 쓴다.
- `.gitignore`에 `.env` 또는 `.env*`가 포함되어 있는지 확인한다. 접속 문자열에 `NEXT_PUBLIC_`을 붙이거나 실제 비밀번호를 Git에 올리지 않는다.

## 6. prisma.config.ts에서 CLI 설정

프로젝트 최상위의 `prisma.config.ts`를 다음과 같이 설정한다.

```ts
import "dotenv/config";
import { defineConfig, env } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: env("MIGRATION_DATABASE_URL"),
  },
});
```

`dotenv/config`가 환경변수를 불러온다. CLI는 `schema` 경로에서 설계도를 읽고 `migrations.path`에 변경 이력을 저장한다. DB에 접속하는 명령은 `datasource.url`을 사용한다.

## 7. schema.prisma에 테이블 구조 정의

아래는 **새 프로젝트에서 독립적으로 실행할 수 있는 연습 예제**다. 기존 FitRoutine의 인증 모델을 이 예제로 덮어쓰면 안 된다.

새 프로젝트의 `prisma/schema.prisma`에 다음 내용을 작성한다.

```prisma
generator client {
  provider = "prisma-client"
  output   = "../generated/prisma"
}

datasource db {
  provider = "postgresql"
}

model Exercise {
  id        Int      @id @default(autoincrement())
  name      String
  bodyPart  String
  createdAt DateTime @default(now())

  @@map("exercise")
}
```

| 코드 | 의미 |
|---|---|
| `generator client` | 생성할 코드 종류와 저장 위치를 지정한다. 경로는 스키마 파일 기준이다. |
| `datasource db` | PostgreSQL을 사용한다고 선언한다. |
| `model Exercise` | 운동 종목 한 건에 어떤 값이 들어가는지 정의한다. |
| `@id` | 각 행을 식별하는 기본키다. |
| `@default(autoincrement())` | 번호를 자동으로 부여한다. |
| `String` / `String?` | 필수 문자열과 NULL을 허용하는 문자열이다. |
| `@default(now())` | 생성 시각을 기본값으로 사용한다. |
| `@@map("exercise")` | 실제 테이블 이름을 소문자 `exercise`로 지정한다. |

여기서 ORM의 매핑을 확인할 수 있다. TypeScript의 `prisma.exercise`로 PostgreSQL의 `exercise` 테이블을 다루고, 조회 결과의 객체 하나가 행 하나에 대응한다.

## 8. 마이그레이션 적용 및 Client 생성

새 연습 프로젝트에서 순서대로 실행한다.

```bash
yarn prisma format
yarn prisma validate
yarn prisma migrate dev --name init_exercise
yarn prisma generate
yarn prisma migrate status
```

1. `format`이 스키마의 들여쓰기와 형식을 정리한다.
2. `validate`가 모델 정의와 설정 오류를 검사한다. DB 접속 성공까지 보장하지는 않는다.
3. `migrate dev`가 변경 SQL을 `prisma/migrations/<생성시각>_init_exercise/migration.sql`에 기록하고 개발 DB에 적용한다.
4. `generate`가 프로젝트 최상위의 `generated/prisma`에 TypeScript 코드와 타입을 만든다.
5. `migrate status`에서 대상 DB 이름과 `Database schema is up to date!`를 확인한다.

pgAdmin에서 **fitroutine → Schemas → public → Tables**를 새로고침하면 `exercise`와 적용 이력을 보관하는 `_prisma_migrations`를 확인할 수 있다.

**파일 관리** — `schema.prisma`와 `prisma/migrations`는 함께 Git에 커밋한다. 이미 적용된 SQL 파일은 임의로 수정하거나 삭제하지 않는다. `generated/prisma`는 재생성할 수 있으므로 직접 편집하지 않는다.

## 9. Next.js 서버에서 Prisma Client 사용

### 공통 연결 파일 만들기

FitRoutine처럼 프로젝트 최상위에 `app`이 있고 `@/`가 프로젝트 루트를 가리킨다고 가정한다. `app/_lib/prisma.ts`를 만든다. `src/app`을 쓰는 프로젝트라면 생성 경로와 import 경로가 일치하도록 조정한다.

```ts
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";

const createPrismaClient = () => {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL is not defined");
  }
  const adapter = new PrismaPg({ connectionString });
  return new PrismaClient({ adapter });
};

const globalForPrisma = globalThis as typeof globalThis & {
  prisma?: PrismaClient;
};

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
```

이 파일은 접속 정보를 읽고 어댑터와 Client를 만든다. 개발 중 파일을 저장할 때마다 Client가 중복 생성되는 일을 줄이기 위해 기존 인스턴스를 재사용한다. 서버 코드에서만 가져온다.

### 연습용 페이지에서 조회 확인하기

새 연습 프로젝트에서 `app/exercises/page.tsx`를 만든다.

```tsx
import { prisma } from "@/app/_lib/prisma";

export const dynamic = "force-dynamic";

export default async function ExercisesPage() {
  const exercises = await prisma.exercise.findMany({
    orderBy: { id: "asc" },
  });

  return (
    <main>
      <h1>운동 종목</h1>
      {exercises.length === 0 && <p>등록된 운동이 없습니다.</p>}
      {exercises.map((exercise) => (
        <p key={exercise.id}>{exercise.name} · {exercise.bodyPart}</p>
      ))}
    </main>
  );
}
```

1. 터미널에서 `yarn dev`를 실행하고 [운동 종목 페이지](http://localhost:3000/exercises)를 연다. 다른 포트가 표시되면 그 포트를 사용한다.
2. 빈 테이블이면 “등록된 운동이 없습니다.”가 표시된다.
3. 다른 터미널에서 `yarn prisma studio`를 실행한다. `exercise`에 `name`은 벤치프레스, `bodyPart`는 가슴으로 한 행을 추가하고 저장한다.
4. 페이지를 새로고침해 “벤치프레스 · 가슴”이 보이면 웹 앱에서 DB 조회까지 확인한 것이다.

| 할 일 | Prisma 메서드 |
|---|---|
| 한 건 생성 | `create()` |
| 여러 건 조회 | `findMany()` |
| 기본키 등 고유한 값으로 한 건 조회 | `findUnique()` |
| 한 건 수정 | `update()` |
| 한 건 삭제 | `delete()` |

행을 추가하거나 값을 수정할 때는 마이그레이션이나 Client 재생성이 필요 없다.

## 10. 기존 FitRoutine을 새 컴퓨터에서 실행하기

이미 코드와 마이그레이션이 있으므로 초기화와 최초 마이그레이션 생성을 반복하지 않는다.

1. 1~2단계에 따라 로컬 PostgreSQL 서버와 빈 `fitroutine` DB를 준비한다.
2. 프로젝트 최상위에서 `yarn install`로 기존 패키지를 설치한다.
3. 5단계를 참고해 `.env`를 복원한다. 인증 기능에는 `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`도 필요하다. 실제 값은 안전한 보관처에서 가져온다.
4. 아래 명령을 순서대로 실행한다.

```bash
yarn db:setup
yarn db:status
yarn dev
```

`db:setup`은 `prisma migrate deploy`로 저장된 마이그레이션을 적용한 뒤 `prisma generate`를 실행한다. **기존 컴퓨터에 있던 회원 정보나 운동 기록은 복사되지 않는다.** 기존 데이터까지 옮기려면 따로 백업하고 복원해야 한다.

### FitRoutine에서 확인한 인증 구조

최초 마이그레이션은 `prisma/migrations/20261218053716_init_auth/migration.sql`이다.

| Prisma 모델 | 실제 테이블 | 역할 |
|---|---|---|
| User | user | 회원 정보 |
| Session | session | 로그인 세션 |
| Account | account | 로그인 방식과 인증 제공자 정보 |
| Verification | verification | 인증 및 검증 정보 |

`app/_lib/auth.ts`에서 Better Auth가 공통 Prisma Client를 사용한다. `User`의 `sessions Session[]`과 `accounts Account[]`는 연관 데이터를 조회하기 위한 필드다. 실제 `user` 테이블에 배열 컬럼이 생기지는 않는다.

## 11. 개발 중 테이블이나 컬럼 추가하기

예를 들어 7단계의 운동 모델에 선택 입력 메모를 추가한다면 `model Exercise` 안에 아래 한 줄을 넣는다.

```prisma
memo String?
```

기존 데이터에는 메모가 없어도 되므로 NULL을 허용했다. FitRoutine에 운동 모델 자체가 없다면 먼저 7단계의 `model Exercise` 블록만 기존 모델 아래에 추가하고 변경 이름을 `create_exercise`로 지정한다.

FitRoutine에서는 다음 단축 명령을 사용할 수 있다.

```bash
yarn db:format
yarn db:validate
yarn db:migrate --name add_exercise_memo
yarn db:generate
yarn db:status
```

SQL을 먼저 확인하려면 위 `db:migrate` 단계 대신 `yarn db:migrate:create --name add_exercise_memo`를 실행한다. 생성된 SQL을 검토한 뒤 `yarn db:migrate`로 적용하고 나머지 단계를 이어 간다. 컬럼 삭제나 데이터 손실 경고가 뜨면 적용 전에 대상 DB와 SQL, 백업을 확인한다.

## 12. FitRoutine 명령어 빠른 참조

왼쪽은 FitRoutine의 `package.json`에 등록된 단축 명령이다. 새 프로젝트에 단축 명령이 없으면 가운데 명령을 사용한다.

| FitRoutine | 기본 명령 | 용도 |
|---|---|---|
| `yarn db:format` | `yarn prisma format` | 스키마 서식 정리 |
| `yarn db:validate` | `yarn prisma validate` | 스키마 유효성 검사 |
| `yarn db:migrate --name 이름` | `yarn prisma migrate dev --name 이름` | 개발 DB 변경 생성 및 적용 |
| `yarn db:migrate:create` | `yarn prisma migrate dev --create-only` | 새 SQL을 적용 전에 검토 |
| `yarn db:generate` | `yarn prisma generate` | Client와 타입 생성 |
| `yarn db:status` | `yarn prisma migrate status` | 마이그레이션 적용 상태 확인 |
| `yarn db:deploy` | `yarn prisma migrate deploy` | 저장된 변경 이력 적용 |
| `yarn db:setup` | `yarn prisma migrate deploy && yarn prisma generate` | 기존 프로젝트 DB 구성 |
| `yarn db:studio` | `yarn prisma studio` | 테이블 데이터 확인 및 편집 |

`yarn auth:generate`는 Better Auth 설정으로 인증 모델을 만드는 별도 명령이다. 실행 후 기존 모델 변경 사항을 검토한다. `db:generate`는 모델을 읽어 TypeScript 코드를 생성한다.

## 13. 막혔을 때 확인할 것

| 증상 | 먼저 확인할 것 |
|---|---|
| DB에 연결할 수 없음 | PostgreSQL 서비스 실행 상태와 주소, 포트, DB 이름을 확인한다. |
| 환경변수가 없다는 오류 | 최상위 `.env`의 키 이름과 `dotenv/config`를 확인하고 개발 서버를 다시 시작한다. |
| Shadow Database 생성 실패 | 2단계의 DB 생성 권한 또는 별도 임시 DB 설정을 확인한다. |
| pgAdmin에 테이블이 안 보임 | 같은 DB의 `public`을 보고 있는지 확인하고 Tables를 새로고침한다. |
| 새 모델에 자동완성이 안 됨 | `generate`를 다시 실행하고 Client import 경로를 확인한다. |
| DB 초기화 또는 reset 안내가 나옴 | 진행을 멈추고 접속 대상과 변경 이력을 확인한다. 초기화하면 데이터가 사라질 수 있다. |

## 공식 자료

- [Prisma와 PostgreSQL 시작하기](https://www.prisma.io/docs/prisma-orm/quickstart/postgresql)
- [Prisma Migrate의 Shadow Database](https://www.prisma.io/docs/orm/prisma-migrate/understanding-prisma-migrate/shadow-database)
