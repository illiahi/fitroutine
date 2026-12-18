import { betterAuth } from "better-auth";

export const auth = betterAuth({
  appName: "FitRoutine",
  baseURL: process.env.BETTER_AUTH_URL,
  basePath: "/api/auth",
  secret: process.env.BETTER_AUTH_SECRET,
});
