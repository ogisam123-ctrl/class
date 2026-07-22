import AppLayout from '@/components/AppLayout';
import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '우리반 ClassOn - 학습 알림, 나이스 급식 & 랜덤 자리 배치',
  description: '나이스 식단 조회 API 연동과 스마트 랜덤 자리 배치, 학급 알림장을 제공하는 종합 학급 관리 웹 서비스입니다.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="antialiased">
        <AppLayout>{children}</AppLayout>
      </body>
    </html>
  );
}
