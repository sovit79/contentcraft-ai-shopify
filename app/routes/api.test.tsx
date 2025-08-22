import { json } from "@remix-run/node";

export const loader = async () => {
  return json({
    message: "API 테스트 성공!",
    timestamp: new Date().toISOString(),
    status: "OK",
    environment: {
      NODE_ENV: process.env.NODE_ENV,
      VERCEL: process.env.VERCEL,
      VERCEL_ENV: process.env.VERCEL_ENV,
    }
  });
};
