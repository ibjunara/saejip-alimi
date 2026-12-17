import Image from "next/image";
import type { ReactNode } from "react";
import {
  contact,
  hero,
  nst,
  sections,
  sources,
  symptoms,
  theory,
  type SectionId,
  type SourceId,
} from "./content";
import Quiz from "./quiz";
import StoryTabs from "./story-tabs";
import { HeroIllustration, MascotSays, WaveDivider } from "./illustrations";
import { NstScene, TheoryScene } from "./motion-scenes";
import { BakeoutPlay, FindParticles, OrderGame, ReadAloud, StickerBoard } from "./focus-play";
import { ChapterStamp, FlipCards, ReadingProgress, SymptomCards, VentPlay } from "./play";

// 그림 아이콘 (장식용 — 화면 낭독기는 읽지 않는다)
const sectionIcons: Record<SectionId, string> = { home: "🏠", theory: "🔍", nst: "🌿", quiz: "🎯", contact: "📞" };
const symptomIcons = ["👃", "🤕", "👀"];
const tipIcons: Record<string, string> = { 환기: "🪟", 공기청정기: "💨", 베이크아웃: "🌡️" };
// NST 제품 카드 색 (실제 제품 라벨 색: S200 주황, F100 초록, S100 파랑)
const productTones = [
  { band: "bg-[#fde3cf]", border: "border-[#f4b183]", chip: "bg-[#fde3cf] text-[#8a4a1c]", dot: "bg-[#e07b39]" },
  { band: "bg-leaf-100", border: "border-leaf-300", chip: "bg-leaf-100 text-leaf-900", dot: "bg-leaf-500" },
  { band: "bg-sky-200", border: "border-sky-500/50", chip: "bg-sky-100 text-[#1f5566]", dot: "bg-sky-500" },
];

// 탭 색 (제품 라벨 색과 같음)
const productTabTones = ["bg-[#fde3cf] border-[#f4b183]", "bg-leaf-100 border-leaf-300", "bg-sky-200 border-sky-500/50"];

// 동화책의 장 이름과 캐릭터의 한마디 (장식용 안내 문구)
// learn: 장 첫머리에 보이는 "이 장에서 배울 것" 한 줄
const chapters: Partial<Record<SectionId, { label: string; say: string; learn: string }>> = {
  theory: { label: "제1장", say: "새집 공기에는 어떤 비밀이 있을까? 같이 알아보자!", learn: "새집 공기 속 물질과, 집에서 할 수 있는 일을 알아봐요." },
  nst: { label: "제2장", say: "공기를 깨끗하게 돕는 방법도 알아볼까?", learn: "NST공법의 3단계(가구 → 수납장 → 벽)를 알아봐요." },
  quiz: { label: "제3장", say: "이제 퀴즈로 확인해 보자. 틀려도 괜찮아!", learn: "배운 내용을 O, X로 확인해요." },
  contact: { label: "마지막 장", say: "더 궁금한 건 전화로 물어봐요!", learn: "더 궁금한 점을 전화로 물어보는 방법을 알아봐요." },
};
// 도장판에 보일 장 이름 (순서대로)
const chapterLabels = sections.flatMap((s) => (chapters[s.id] ? [chapters[s.id]!.label] : []));

// 한 페이지 구성 — 위쪽 고정 메뉴 + 칸 5개 + "다음" 버튼
// 글은 모두 content.ts에서 가져온다.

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
      className="mt-10 inline-flex min-h-12 items-center gap-2 rounded-full bg-leaf-600 px-7 font-story text-xl text-white shadow-[0_4px_0_#2a562c] transition-transform hover:-translate-y-0.5 hover:bg-leaf-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf-600"
    >
      다음 장: {next.menu} <span aria-hidden="true">↓</span>
    </a>
  );
}

// 칸 하나 = 동화책 한 쪽 (종이 카드 + 장 이름 + 캐릭터 말풍선 + 쪽 번호)
function Section({ id, title, read, after, children }: { id: SectionId; title: string; read?: string[]; after?: ReactNode; children?: ReactNode }) {
  const chapter = chapters[id];
  const page = sections.findIndex((s) => s.id === id);
  return (
    <section
      id={id}
      // scroll-mt: 위쪽 고정 메뉴에 제목이 가려지지 않게 여백을 둔다
      className="scroll-mt-16 px-4 py-8 sm:py-12"
    >
      <div className="relative mx-auto w-full max-w-3xl rounded-[2rem] border-2 border-paper-200 bg-paper-50 p-6 shadow-[0_6px_0_#efe3c6] sm:p-10">
        {chapter && (
          <p className="inline-block rounded-full bg-leaf-600 px-4 py-1 font-story text-base text-white">
            {chapter.label}
          </p>
        )}
        <h2 className="mt-3 flex items-center gap-3 font-story text-3xl text-leaf-700 sm:text-4xl">
          <span aria-hidden="true" className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-3xl shadow-sm ring-2 ring-paper-200">
            {sectionIcons[id]}
          </span>
          {title}
        </h2>
        {chapter && (
          <p className="mt-4 rounded-2xl bg-leaf-50 px-4 py-3 font-story text-xl leading-8 text-leaf-700">
            <span aria-hidden="true">📖 </span>이 장에서 배울 것: {chapter.learn}
          </p>
        )}
        {read && <ReadAloud lines={read} />}
        {chapter && <MascotSays>{chapter.say}</MascotSays>}
        {children}
        {chapter && <ChapterStamp label={chapter.label} />}
        {after}
        <NextButton from={id} />
        {/* 쪽 번호 */}
        <p aria-hidden="true" className="mt-8 text-center font-story text-base text-paper-300">
          - {page} -
        </p>
      </div>
    </section>
  );
}

// 칸 안의 작은 제목
function SubHeading({ children }: { children: ReactNode }) {
  return <h3 className="mt-10 font-story text-2xl text-leaf-900 sm:text-3xl">{children}</h3>;
}

// 어른을 위한 자세한 정보 (눌러서 펼치기) — 글과 출처는 그대로 두고 접어만 둔다
function ForAdults({ label = "어른을 위한 자세한 정보", children }: { label?: string; children: ReactNode }) {
  return (
    <details className="group mt-5 rounded-2xl border-2 border-dashed border-paper-300 bg-white/70">
      <summary className="flex min-h-12 cursor-pointer list-none items-center gap-2 px-4 font-story text-lg text-leaf-700 [&::-webkit-details-marker]:hidden">
        <span aria-hidden="true">👨‍👩‍👧</span>
        <span className="flex-1">{label}</span>
        <span aria-hidden="true" className="transition-transform group-open:rotate-180 motion-reduce:transition-none">
          ▼
        </span>
      </summary>
      <div className="px-4 pb-4">{children}</div>
    </details>
  );
}

// 출처 표시 (새 창으로 열림)
function Source({ id }: { id: SourceId }) {
  const s = sources[id];
  return (
    <p className="mt-3 text-sm text-leaf-900/60">
      출처:{" "}
      <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-leaf-700">
        {s.name}
      </a>
    </p>
  );
}

export default function Home() {
  return (
    <>
      {/* 위쪽 고정 메뉴 */}
      <header className="sticky top-0 z-40 border-b-2 border-paper-200 bg-paper-50/95 backdrop-blur">
        <ReadingProgress />
        <nav
          aria-label="주요 메뉴"
          className="mx-auto flex h-14 w-full max-w-3xl items-center gap-1 px-3 sm:gap-2 sm:px-5"
        >
          <a href="#home" className="mr-auto flex items-center gap-2" aria-label="처음으로">
            <Image src="/logo.png" alt="" width={36} height={36} className="h-9 w-9 rounded-lg" />
            <span className="hidden font-story text-xl text-leaf-700 sm:inline">새집증후군 알리미</span>
          </a>
          {sections
            .filter((s) => s.id !== "home" && s.id !== "contact")
            .map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                aria-label={s.menu}
                className="inline-flex min-h-11 items-center rounded-full px-3 font-story text-lg text-leaf-900 hover:bg-paper-100"
              >
                {/* 휴대폰에서는 짧은 이름, 넓은 화면에서는 전체 이름 */}
                <span className="sm:hidden">{s.menuShort}</span>
                <span className="hidden sm:inline">{s.menu}</span>
              </a>
            ))}
          <a
            href="#contact"
            aria-label="전화 문의"
            className="ml-1 inline-flex min-h-11 items-center gap-1 rounded-full bg-leaf-600 px-3 font-story text-lg text-white hover:bg-leaf-700"
          >
            <span aria-hidden="true">☎</span> 문의
          </a>
        </nav>
      </header>

      <main className="flex-1">
        {/* ① 첫 화면 */}
        <section id="home" className="scroll-mt-16 px-4 pt-8 pb-4 sm:pt-12">
          {/* 동화책 표지: 두꺼운 테두리 + 책등(왼쪽 띠) */}
          <div className="relative mx-auto flex max-w-3xl flex-col items-center overflow-hidden rounded-[2rem] border-4 border-leaf-700 bg-sky-50 px-6 pt-8 pb-10 pl-9 text-center shadow-[0_8px_0_#2a562c] sm:px-12 sm:pl-16">
            <span aria-hidden="true" className="absolute inset-y-0 left-0 w-3 bg-leaf-600 sm:w-5" />
            <p className="font-story text-lg text-leaf-600">그림으로 보는 새집 공기 이야기</p>
            <div className="mt-4 w-full max-w-sm rounded-[1.75rem] border-4 border-white bg-white shadow-md">
              <HeroIllustration />
            </div>
            <h1 className="mt-8 font-story text-4xl text-leaf-700 sm:text-5xl">{hero.title}</h1>
            <p className="mt-4 text-lg leading-relaxed text-leaf-900/80">{hero.tagline}</p>
            <div className="mx-auto max-w-sm text-left">
              <MascotSays big>안녕! 새집 공기 이야기를 들려줄게.</MascotSays>
            </div>
            <a
              href="#theory"
              className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-leaf-600 px-8 font-story text-xl text-white shadow-[0_4px_0_#2a562c] transition-transform hover:-translate-y-0.5 hover:bg-leaf-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf-600"
            >
              {hero.cta} <span aria-hidden="true">↓</span>
            </a>
          </div>
        </section>
        <WaveDivider from="transparent" to="#efe3c6" />

        {/* ② 이론·증상 */}
        <Section id="theory" title="새집증후군 이론과 증상" read={[theory.heading, ...theory.points.map((p) => p.text), symptoms.heading, ...symptoms.list]}>
          {/* 이론 */}
          <SubHeading>{theory.heading}</SubHeading>
          <ul className="mt-4 space-y-3 text-lg leading-8">
            {theory.points.map((p) => (
              <li key={p.text} className="flex gap-3">
                <span aria-hidden="true" className="mt-3 h-2 w-2 shrink-0 rounded-full bg-leaf-500" />
                <span>{p.text}</span>
              </li>
            ))}
          </ul>
          <Source id="S3" />

          {/* 움직이는 그림 / 숨은 알갱이 찾기 — 탭으로 한 장씩 */}
          <StoryTabs
            idPrefix="see"
            label="그림으로 알아보기"
            hint="그림으로 보고, 직접 찾아봐요"
            tabs={[
              { top: "🎬", main: "움직이는 그림", icon: true },
              { top: "🔎", main: "알갱이 찾기", icon: true },
            ]}
            panels={[<TheoryScene key="scene" />, <FindParticles key="find" />]}
          />

          {/* 어려운 말 카드 (눌러서 뒤집기) */}
          <FlipCards terms={theory.terms} />

          {/* 권고기준 */}
          <SubHeading>{theory.standard.heading}</SubHeading>
          <p className="mt-4 text-lg leading-8">{theory.standard.intro}</p>
          <ForAdults label="어른을 위한 자세한 정보: 기준 표">
          <div className="mt-2 overflow-hidden rounded-2xl border border-sky-200">
            <table className="w-full text-left text-base">
              <caption className="sr-only">신축 공동주택 실내공기질 권고기준</caption>
              <thead className="bg-sky-100 text-leaf-900">
                <tr>
                  <th scope="col" className="px-4 py-3 font-bold">물질</th>
                  <th scope="col" className="px-4 py-3 font-bold">권고기준</th>
                </tr>
              </thead>
              <tbody>
                {theory.standard.rows.map((r) => (
                  <tr key={r.name} className="border-t border-sky-100">
                    <td className="px-4 py-3">{r.name}</td>
                    <td className="px-4 py-3 font-medium whitespace-nowrap">{r.limit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-base text-leaf-900/70">{theory.standard.unitNote}</p>
          <Source id={theory.standard.source} />
          </ForAdults>

          {/* 증상 */}
          <SubHeading>{symptoms.heading}</SubHeading>
          <SymptomCards list={symptoms.list} icons={symptomIcons} tips={symptoms.tapTips} />
          <Source id={symptoms.source} />

          {/* 집에서 할 수 있는 일 */}
          <SubHeading>{symptoms.tipsHeading}</SubHeading>
          {/* 환기·공기청정기·베이크아웃을 탭으로 한 장씩 (환기·베이크아웃은 직접 해 보기 포함) */}
          <StoryTabs
            idPrefix="tips"
            label="집에서 할 수 있는 일"
            hint="하나씩 눌러서 살펴봐요"
            tabs={symptoms.tips.map((t) => ({ top: tipIcons[t.title], main: t.title, icon: true }))}
            panels={symptoms.tips.map((t) => (
              <div key={t.title}>
                <div className="rounded-2xl bg-leaf-50 p-5">
                  <p className="flex items-center gap-2 text-lg font-bold text-leaf-700">
                    <span aria-hidden="true" className="text-3xl">
                      {tipIcons[t.title]}
                    </span>
                    {t.title}
                  </p>
                  <p className="mt-1 text-lg leading-8">{t.text}</p>
                  {t.title === "베이크아웃" && (
                    <p className="mt-2 text-base text-leaf-900/70">
                      <span className="font-bold">베이크아웃이란?</span> {symptoms.bakeoutTerm}
                    </p>
                  )}
                </div>
                {t.title === "환기" && <VentPlay />}
                {t.title === "베이크아웃" && <BakeoutPlay />}
              </div>
            ))}
          />
          <Source id={symptoms.tipsSource} />

          {/* 병원 진료 안내 */}
          <div role="note" className="mt-8 rounded-2xl border-2 border-amber-300 bg-amber-50 p-5">
            <p className="text-lg font-bold text-amber-900">
              <span aria-hidden="true">⚠ </span>
              {symptoms.warning.title}
            </p>
            {symptoms.warning.lines.map((l) => (
              <p key={l} className="mt-2 text-lg leading-8 text-amber-950">
                {l}
              </p>
            ))}
          </div>
        </Section>

        {/* ③ NST공법 */}
        <Section id="nst" title="NST공법" read={[nst.heading, nst.intro, ...nst.steps.map((s) => `${s.step}단계 ${s.product}. ${s.how.join(" ")}`)]}>
          <SubHeading>{nst.heading}</SubHeading>
          <p className="mt-4 text-lg leading-8">{nst.intro}</p>
          <NstScene />

          {/* 3단계 제품 카드 — 탭으로 한 장씩 (라벨 색은 실제 제품 용기 색: 주황·초록·파랑) */}
          <StoryTabs
            idPrefix="nst"
            label="NST공법 3단계"
            hint="단계를 눌러서 하나씩 살펴봐요"
            tabs={nst.steps.map((s) => ({ top: `${s.step}단계`, main: s.product.replace("NST-", ""), sub: s.role, tone: productTabTones[s.step - 1] }))}
            panels={nst.steps.map((s) => {
              const tone = productTones[s.step - 1];
              return (
                <div key={s.product} className={`overflow-hidden rounded-3xl border-2 bg-white shadow-sm ${tone.border}`}>
                  {/* 머리띠: 단계 + 제품 이름 + 하는 일 */}
                  <div className={`flex items-center gap-3 px-5 py-4 ${tone.band}`}>
                    <span
                      aria-hidden="true"
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white font-story text-xl text-leaf-900 shadow-sm"
                    >
                      {s.step}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="font-story text-base text-leaf-900/80">{s.step}단계</p>
                      <h4 className="font-story text-2xl whitespace-nowrap text-leaf-900">{s.product}</h4>
                    </div>
                    <span className="rounded-full bg-white px-3 py-1 font-story text-base text-leaf-900 shadow-sm">{s.role}</span>
                  </div>

                  <div className="p-5">
                    {/* 어디에, 어떻게 */}
                    <div className="grid gap-2 sm:grid-cols-2">
                      <p className="flex items-center gap-2 rounded-2xl bg-paper-50 px-4 py-3 text-base font-bold">
                        <span aria-hidden="true" className="text-2xl">🏠</span>
                        {s.where}
                      </p>
                      <p className="flex items-center gap-2 rounded-2xl bg-paper-50 px-4 py-3 text-base font-bold">
                        <span aria-hidden="true" className="text-2xl">{s.step === 1 ? "🖌️" : "💦"}</span>
                        {s.method}
                      </p>
                    </div>

                    {/* 어떻게 작동하나요 */}
                    <ul className="mt-4 space-y-2 text-lg leading-8">
                      {s.how.map((h) => (
                        <li key={h} className="flex gap-3">
                          <span aria-hidden="true" className={`mt-3 h-2 w-2 shrink-0 rounded-full ${tone.dot}`} />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    {/* 작동 순서 그림 요약 */}
                    <ol aria-label={`${s.product} 작동 순서`} className="mt-4 flex flex-wrap items-center gap-1.5">
                      {s.flow.map((f, i) => (
                        <li key={f} className="flex items-center gap-1.5">
                          <span className={`rounded-full px-3 py-1 font-story text-base ${tone.chip}`}>{f}</span>
                          {i < s.flow.length - 1 && (
                            <span aria-hidden="true" className="text-leaf-600">
                              →
                            </span>
                          )}
                        </li>
                      ))}
                    </ol>

                    <ForAdults label="어른을 위한 자세한 정보: 시공 장소·시험 결과">
                    {/* 시공하는 곳 */}
                    <p className="mt-2 font-story text-lg text-leaf-700">이런 곳에 시공해요</p>
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {s.places.map((pl) => (
                        <li key={pl} className="rounded-xl border-2 border-paper-200 bg-paper-50 px-3 py-1.5 text-base">
                          <span aria-hidden="true">📍 </span>
                          {pl}
                        </li>
                      ))}
                    </ul>

                    {/* 시험 결과 (조건과 함께) */}
                    {s.test && (
                      <div className="mt-5 rounded-2xl bg-sky-50 p-4">
                        <p className="font-story text-lg text-leaf-700">
                          <span aria-hidden="true">🔬 </span>시험 결과
                        </p>
                        <p className="mt-1 text-base leading-7">{s.test.text}</p>
                        <p className="mt-1 text-sm font-medium text-leaf-900/70">※ {s.test.condition}</p>
                      </div>
                    )}

                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex min-h-11 items-center gap-1 font-bold text-leaf-700 underline underline-offset-4 hover:text-leaf-900"
                    >
                      {s.product} 자세히 보기 <span aria-hidden="true">↗</span>
                    </a>
                    </ForAdults>
                  </div>
                </div>
              );
            })}
          />
          <p className="mt-3 text-base text-leaf-900/70">{nst.stepsNote}</p>
          {/* 순서 맞추기 */}
          <OrderGame steps={nst.steps} />
          <Source id={nst.source} />

          {/* 시공 안내 */}
          <SubHeading>시공은 이렇게 해요</SubHeading>
          <ul className="mt-4 space-y-2 text-lg leading-8">
            {nst.process.map((p) => (
              <li key={p} className="flex gap-3">
                <span aria-hidden="true" className="mt-3 h-2 w-2 shrink-0 rounded-full bg-leaf-500" />
                <span>{p}</span>
              </li>
            ))}
          </ul>

          {/* 이미 시공한 고객 안내 */}
          <div role="note" className="mt-8 rounded-2xl border-2 border-leaf-300 bg-leaf-50 p-5">
            <p className="text-lg font-bold text-leaf-700">이미 시공한 고객님께</p>
            <p className="mt-2 text-lg leading-8">
              {nst.customerNotice.split(contact.phone)[0]}
              <a href={contact.tel} className="font-bold whitespace-nowrap text-leaf-700 underline underline-offset-2">
                {contact.phone}
              </a>
              {nst.customerNotice.split(contact.phone)[1]}
            </p>
          </div>

          {/* 칸 맨 아래: knst.co.kr 링크와 확인 날짜 */}
          <div className="mt-8 border-t border-sky-200 pt-6">
            <a
              href={nst.moreLink.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-lg font-bold text-leaf-700 underline underline-offset-4 hover:text-leaf-900"
            >
              {nst.moreLink.text} <span aria-hidden="true">↗</span>
            </a>
            <p className="mt-2 text-sm text-leaf-900/60">
              knst.co.kr 내용 확인 날짜: {nst.checkedDate}
            </p>
          </div>
        </Section>

        {/* ④ OX 퀴즈 */}
        <Section id="quiz" title="OX 퀴즈">
          <p className="mt-4 text-lg leading-8">
            새집증후군 상식, 얼마나 알고 있나요? O나 X를 눌러 보세요.
          </p>
          <Quiz />
        </Section>

        {/* ⑤ 전화 문의 */}
        <Section id="contact" title="전화 문의" after={<StickerBoard labels={chapterLabels} />}>
          <p className="mt-4 text-lg leading-8">
            더 궁금한 점이 있거나 시공 상담이 필요하면 전화로 문의해 주세요.
          </p>
          <div className="mt-6 flex flex-col items-start gap-4 rounded-2xl bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:gap-6">
            {/* 휴대폰: 누르면 전화 앱이 열린다 */}
            <a
              href={contact.tel}
              className="inline-flex min-h-14 items-center gap-2 rounded-full bg-leaf-600 px-8 font-story text-2xl text-white shadow-[0_4px_0_#2a562c] transition-colors hover:bg-leaf-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf-600"
            >
              <span aria-hidden="true" className="anim-wiggle">📞</span> {contact.button}
            </a>
            {/* PC: 전화가 걸리지 않으므로 번호와 상담 시간을 글자로도 보여준다 */}
            <div>
              <p className="text-2xl font-extrabold tracking-wide whitespace-nowrap text-leaf-700">
                {contact.phone}
              </p>
              <p className="mt-1 text-lg text-leaf-900/80">{contact.hours}</p>
            </div>
          </div>
        </Section>
      </main>
    </>
  );
}
