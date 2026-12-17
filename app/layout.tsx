import type { Metadata } from "next";
import { Jua, Noto_Sans_KR } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

// 한글 글꼴: Noto Sans KR
// 한글은 미리 내려받을 하위 세트(subset) 목록에 없어서 preload를 끄고,
// 브라우저가 화면에 필요한 글자만 내려받게 둔다.
const notoSansKr = Noto_Sans_KR({
  variable: "--font-noto-kr",
  weight: ["400", "500", "700", "800"],
  preload: false,
  display: "swap",
});

// 동화책 느낌 글꼴: Jua (제목·버튼·말풍선에만 쓴다)
const jua = Jua({
  variable: "--font-jua",
  weight: "400",
  preload: false,
  display: "swap",
});

export const metadata: Metadata = {
  title: "새집증후군 알리미 | NST공법",
  description:
    "새집증후군이 무엇인지, 어떤 증상이 있는지, NST공법은 무엇인지 쉽게 알아보세요.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={`${notoSansKr.variable} ${jua.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        {children}
        {/* Vercel 방문자 통계: 조회수만 센다 (쿠키·개인정보 없음). 배포한 뒤부터 집계된다. */}
        <Analytics />
      </body>
    </html>
  );
}
