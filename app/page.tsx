import Image from "next/image";
import type { ReactNode } from "react";
import { contact, hero, sections, type SectionId } from "./content";

// 작업 4: 한 페이지 뼈대 — 위쪽 고정 메뉴 + 칸 5개 + "다음" 버튼
// 각 칸의 내용은 PLAN.md 작업 5~8에서 채운다.

// 다음 칸의 id와 이름을 찾는다 (마지막 칸이면 없음)
function nextOf(id: SectionId) {
  const i = sections.findIndex((s) => s.id === id);
  return sections[i + 1];
}

function NextButton({ from }: { from: SectionId }) {
  const next = nextOf(from);
  if (!next) return null;
  return (
    <a
      href={`#${next.id}`}
      className="mt-10 inline-flex min-h-12 items-center gap-2 rounded-full bg-leaf-600 px-7 text-lg font-bold text-white shadow-md transition-colors hover:bg-leaf-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf-600"
    >
      다음: {next.menu} <span aria-hidden="true">↓</span>
    </a>
  );
}

function Section({
  id,
  title,
  tone = "white",
  children,
}: {
  id: SectionId;
  title: string;
  tone?: "white" | "sky";
  children?: ReactNode;
}) {
  return (
    <section
      id={id}
      // scroll-mt: 위쪽 고정 메뉴에 제목이 가려지지 않게 여백을 둔다
      className={`scroll-mt-16 px-5 py-16 sm:py-20 ${tone === "sky" ? "bg-sky-100" : "bg-white"}`}
    >
      <div className="mx-auto w-full max-w-3xl">
        <h2 className="text-2xl font-extrabold text-leaf-700 sm:text-3xl">{title}</h2>
        {children}
        <NextButton from={id} />
      </div>
    </section>
  );
}

function Placeholder({ task }: { task: string }) {
  return (
    <p className="mt-6 rounded-2xl border-2 border-dashed border-sky-200 p-6 text-leaf-900/60">
      이 칸의 내용은 {task}에서 채워요.
    </p>
  );
}

export default function Home() {
  return (
    <>
      {/* 위쪽 고정 메뉴 */}
      <header className="sticky top-0 z-40 border-b border-sky-200 bg-white/95 backdrop-blur">
        <nav
          aria-label="주요 메뉴"
          className="mx-auto flex h-14 w-full max-w-3xl items-center gap-1 px-3 sm:gap-2 sm:px-5"
        >
          <a href="#home" className="mr-auto flex items-center gap-2" aria-label="처음으로">
            <Image src="/logo.png" alt="" width={36} height={36} className="h-9 w-9 rounded-lg" />
            <span className="hidden font-extrabold text-leaf-700 sm:inline">새집증후군 알리미</span>
          </a>
          {sections
            .filter((s) => s.id !== "home" && s.id !== "contact")
            .map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                aria-label={s.menu}
                className="rounded-full px-3 py-2 text-base font-bold text-leaf-900 hover:bg-sky-100"
              >
                {/* 휴대폰에서는 짧은 이름, 넓은 화면에서는 전체 이름 */}
                <span className="sm:hidden">{s.menuShort}</span>
                <span className="hidden sm:inline">{s.menu}</span>
              </a>
            ))}
          <a
            href="#contact"
            aria-label="전화 문의"
            className="ml-1 rounded-full bg-leaf-600 px-3 py-2 text-base font-bold text-white hover:bg-leaf-700"
          >
            <span aria-hidden="true">☎</span> 문의
          </a>
        </nav>
      </header>

      <main className="flex-1">
        {/* ① 첫 화면 */}
        <section
          id="home"
          className="scroll-mt-16 bg-sky-50 px-5 py-20 text-center sm:py-28"
        >
          <div className="mx-auto flex max-w-3xl flex-col items-center">
            <Image
              src="/logo.png"
              alt="NST공법 로고 — 실내공기질개선 시공"
              width={693}
              height={693}
              priority
              className="h-32 w-32 rounded-2xl shadow-md sm:h-40 sm:w-40"
            />
            <h1 className="mt-8 text-3xl font-extrabold tracking-tight text-leaf-700 sm:text-4xl">
              {hero.title}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-leaf-900/80">{hero.tagline}</p>
            <a
              href="#theory"
              className="mt-10 inline-flex min-h-12 items-center gap-2 rounded-full bg-leaf-600 px-8 text-lg font-bold text-white shadow-md transition-colors hover:bg-leaf-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf-600"
            >
              {hero.cta} <span aria-hidden="true">↓</span>
            </a>
          </div>
        </section>

        {/* ② 이론·증상 */}
        <Section id="theory" title="새집증후군 이론과 증상">
          <Placeholder task="작업 5" />
        </Section>

        {/* ③ NST공법 */}
        <Section id="nst" title="NST공법" tone="sky">
          <Placeholder task="작업 6" />
        </Section>

        {/* ④ OX 퀴즈 */}
        <Section id="quiz" title="OX 퀴즈">
          <Placeholder task="작업 7" />
        </Section>

        {/* ⑤ 전화 문의 */}
        <Section id="contact" title="전화 문의" tone="sky">
          <Placeholder task={`작업 8 (${contact.phone})`} />
        </Section>
      </main>
    </>
  );
}
