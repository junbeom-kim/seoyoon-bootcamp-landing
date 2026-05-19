import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "0→10K | 박서윤 인스타 6주 부트캠프",
  description:
    "전 광고대행사 카피라이터 출신, 7만 팔로워 박서윤이 직접 알려주는 인스타 성장 부트캠프. 6주 후 1만 팔로워.",
  openGraph: {
    title: "0→10K · 6주 인스타 부트캠프",
    description: "감 잡기 말고, 시스템으로 키운다.",
    locale: "ko_KR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body className="bg-[#0A0A0F] text-white antialiased">{children}</body>
    </html>
  );
}
