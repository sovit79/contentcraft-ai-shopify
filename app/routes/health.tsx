import { json } from "@remix-run/node";

export const loader = async () => {
  return json({
    status: "OK",
    message: "Health check passed",
    timestamp: new Date().toISOString(),
    vercel: process.env.VERCEL || "false",
    nodeEnv: process.env.NODE_ENV || "unknown"
  });
};

export default function Health() {
  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1>Health Check</h1>
      <p>If you can see this, the Remix app is working!</p>
    </div>
  );
}
