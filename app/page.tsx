import Image from "next/image";

// 작업 1: 기본 틀 — 로고와 한글 제목만 보이는 첫 화면
// (각 칸의 내용은 PLAN.md 작업 4~8에서 채운다)
export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-5 py-16 text-center">
      <Image
        src="/logo.png"
        alt="NST공법 로고 — 실내공기질개선 시공"
        width={693}
        height={693}
        priority
        className="h-32 w-32 rounded-2xl shadow-md sm:h-40 sm:w-40"
      />
      <h1 className="mt-8 text-3xl font-extrabold tracking-tight text-leaf-700 sm:text-4xl">
        새집증후군 알리미
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-leaf-900/80">
        새집증후군, 쉽게 알아보세요.
      </p>
    </main>
  );
}
