import { json } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";

import styles from "./styles.module.css";

export const loader = async () => {
  // 환경 변수 확인
  const envCheck = {
    SHOPIFY_API_KEY: !!process.env.SHOPIFY_API_KEY,
    SHOPIFY_API_SECRET: !!process.env.SHOPIFY_API_SECRET,
    SHOPIFY_APP_URL: !!process.env.SHOPIFY_APP_URL,
    SCOPES: !!process.env.SCOPES,
  };

  return json({
    message: "ContentCraft AI - Vercel 어댑터로 수정 완료!",
    timestamp: new Date().toISOString(),
    status: "✅ 정상 작동",
    envCheck,
    nodeEnv: process.env.NODE_ENV || "unknown",
    vercelEnv: process.env.VERCEL_ENV || "unknown"
  });
};

export default function App() {
  const { message, timestamp, status, envCheck, nodeEnv, vercelEnv } = useLoaderData<typeof loader>();

  return (
    <div className={styles.index}>
      <div className={styles.content}>
        <h1 className={styles.heading}>🎉 ContentCraft AI</h1>
        <p className={styles.text}>
          {message}
        </p>
        <p style={{ fontSize: '16px', color: '#28a745', fontWeight: 'bold', marginTop: '10px' }}>
          상태: {status}
        </p>
        <p style={{ fontSize: '14px', color: '#666', marginTop: '10px' }}>
          배포 시간: {timestamp}
        </p>
        <p style={{ fontSize: '12px', color: '#888', marginTop: '5px' }}>
          환경: {nodeEnv} | Vercel: {vercelEnv}
        </p>

        <div style={{ marginTop: '20px', padding: '15px', background: '#f8f9fa', borderRadius: '8px' }}>
          <h4 style={{ margin: '0 0 10px 0', color: '#333' }}>🔧 Vercel 어댑터 적용 완료!</h4>
          <p style={{ fontSize: '12px', color: '#666', margin: '5px 0' }}>
            Node 어댑터 → Vercel 어댑터로 변경
          </p>
          <h4 style={{ margin: '10px 0 5px 0', color: '#333' }}>환경 변수 상태:</h4>
          {Object.entries(envCheck).map(([key, value]) => (
            <div key={key} style={{ fontSize: '12px', color: value ? '#28a745' : '#dc3545' }}>
              {key}: {value ? '✅' : '❌'}
            </div>
          ))}
        </div>

        <ul className={styles.list}>
          <li>
            <strong>✅ Vercel 어댑터</strong>. Node 어댑터에서 Vercel 어댑터로 변경 완료.
          </li>
          <li>
            <strong>🚀 Shopify 앱</strong>. ContentCraft AI가 준비되었습니다.
          </li>
          <li>
            <strong>🔧 다음 단계</strong>. 실제 앱 기능을 개발할 차례입니다.
          </li>
        </ul>
      </div>
    </div>
  );
}
