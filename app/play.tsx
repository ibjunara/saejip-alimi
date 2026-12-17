"use client";

// 아이들이 직접 눌러 보는 재미 요소 모음
// - 단어 카드 뒤집기, 창문 열기 체험, 증상 카드 누르기, 읽기 진행 막대, 장 도장
// 아무것도 저장하지 않는다 (새로고침하면 처음으로 돌아간다).

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { addStamp } from "./focus-play";
import { MascotSays } from "./illustrations";

// ── 단어 카드 뒤집기 ─────────────────────────────

export function FlipCards({ terms }: { terms: { word: string; meaning: string }[] }) {
  const [flipped, setFlipped] = useState<string[]>([]);
  const toggle = (w: string) => setFlipped((f) => (f.includes(w) ? f.filter((x) => x !== w) : [...f, w]));
  return (
    <div className="mt-6 rounded-2xl bg-sky-50 p-5">
      <p className="font-story text-lg text-leaf-700">
        <span aria-hidden="true">🃏 </span>어려운 말 카드 — 눌러서 뒤집어 봐요!
      </p>
      <ul className="mt-3 grid grid-cols-2 gap-2 sm:gap-3">
        {terms.map((t) => {
          const on = flipped.includes(t.word);
          return (
            <li key={t.word} className="perspective-[800px]">
              <button
                type="button"
                onClick={() => toggle(t.word)}
                aria-pressed={on}
                aria-label={on ? `${t.word}: ${t.meaning}` : `${t.word} 카드, 눌러서 뜻 보기`}
                className={`relative grid min-h-36 w-full transition-transform duration-500 transform-3d motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf-600 ${on ? "rotate-y-180" : ""}`}
              >
                {/* 앞면 */}
                <span className="col-start-1 row-start-1 flex flex-col items-center justify-center rounded-2xl border-2 border-sky-200 bg-white p-4 shadow-sm backface-hidden">
                  <span className="font-story text-xl leading-7 text-leaf-700 sm:text-2xl">{t.word}</span>
                  <span className="mt-1 text-sm text-leaf-900/60">👆 눌러서 뜻 보기</span>
                </span>
                {/* 뒷면 */}
                <span className="col-start-1 row-start-1 flex flex-col items-center justify-center rounded-2xl border-2 border-leaf-300 bg-leaf-50 p-3 text-center rotate-y-180 backface-hidden">
                  <span className="font-story text-base text-leaf-600">{t.word}</span>
                  <span className="mt-1 text-base leading-6">{t.meaning}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

// ── 창문 열기 체험 ─────────────────────────────

const GAS = ["#e76f51", "#f4a261", "#b5838d"];
const DOTS = [
  [60, 70],
  [95, 110],
  [130, 60],
  [150, 120],
  [175, 80],
  [110, 85],
  [80, 130],
];

export function VentPlay() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<"start" | "opened" | "closedAgain">("start");
  const toggle = () => {
    setOpen((o) => !o);
    setStep(open ? "closedAgain" : "opened");
  };
  const say = {
    start: "창문을 눌러서 열어 봐!",
    opened: "바람이 통하니까 물질이 밖으로 나가!",
    closedAgain: "물질은 조금씩 계속 나와. 그래서 꾸준히 환기해야 해!",
  }[step];

  return (
    <div className="mt-6 rounded-3xl border-2 border-paper-200 bg-white p-4 shadow-sm">
      <p className="font-story text-lg text-leaf-700">
        <span aria-hidden="true">🖐️ </span>직접 해 보기: 창문 열기
      </p>
      <button
        type="button"
        onClick={toggle}
        aria-pressed={open}
        className="mt-3 block w-full overflow-hidden rounded-2xl ring-2 ring-paper-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf-600"
      >
        <svg viewBox="0 0 320 180" aria-hidden="true" className="block h-auto w-full">
          <rect width="320" height="180" fill="#deeef1" />
          <rect width="250" height="140" fill="#f6efe0" />
          <rect y="140" width="250" height="40" fill="#d9b98a" />
          <rect x="250" y="146" width="70" height="34" fill="#9eba79" />
          <rect x="292" y="104" width="6" height="44" fill="#8a6a4a" />
          <circle cx="295" cy="98" r="16" fill="#5e9b4c" />
          <rect x="246" width="6" height="180" fill="#c49f6c" />
          {/* 창문 */}
          <rect x="196" y="34" width="50" height="66" rx="4" fill="#c3e0e6" stroke="#2a562c" strokeWidth="3" />
          <g
            style={{ transformBox: "fill-box", transformOrigin: "right center", transform: open ? "scaleX(0.12)" : "scaleX(1)" }}
            className="motion-safe:transition-transform motion-safe:duration-700"
          >
            <rect x="197.5" y="35.5" width="47" height="63" rx="3" fill="#e9f5f7" stroke="#2a562c" strokeWidth="2" />
            <path d="M221 36 V98" stroke="#2a562c" strokeWidth="2" />
          </g>
          {!open && (
            <text x="221" y="122" textAnchor="middle" className="font-story" fontSize="13" fill="#2a562c">
              👆 눌러요
            </text>
          )}
          {/* 바람 */}
          <g fill="none" stroke="#3e8fa6" strokeWidth="3" strokeLinecap="round" strokeDasharray="7 7" style={{ opacity: open ? 1 : 0 }} className="motion-safe:transition-opacity motion-safe:duration-500">
            <path className="s-wind" d="M40 60 q50 -12 100 0 t150 -6" />
            <path className="s-wind" d="M40 90 q50 10 100 0 t150 4" />
          </g>
          {/* 물질: 열면 바람 타고 밖으로, 닫으면 천천히 다시 나온다 */}
          {DOTS.map(([x, y], i) => (
            <g
              key={i}
              style={{
                transform: open ? `translate(${270 - x + i * 6}px, ${-20 + (i % 3) * 14}px)` : "translate(0, 0)",
                opacity: open ? 0 : 1,
                transitionDelay: open ? `${i * 0.12}s` : `${0.8 + i * 0.35}s`,
              }}
              className="motion-safe:transition-[transform,opacity] motion-safe:duration-[1600ms]"
            >
              <circle cx={x} cy={y} r="6" fill={GAS[i % 3]} />
              <circle cx={x - 2} cy={y - 1} r="1" fill="#3b1f1f" />
              <circle cx={x + 2} cy={y - 1} r="1" fill="#3b1f1f" />
            </g>
          ))}
        </svg>
        <span className="flex min-h-12 items-center justify-center gap-2 bg-leaf-600 font-story text-xl text-white">
          <span aria-hidden="true">🪟</span>
          {open ? "창문 닫기" : "창문 열기"}
        </span>
      </button>
      <div aria-live="polite">
        <MascotSays>{say}</MascotSays>
      </div>
    </div>
  );
}

// ── 증상 카드 누르기 ─────────────────────────────

export function SymptomCards({ list, icons, tips }: { list: string[]; icons: string[]; tips: string[] }) {
  const [picked, setPicked] = useState<number | null>(null);
  return (
    <>
      <p className="mt-3 text-base text-leaf-900/70">👆 카드를 눌러 보세요.</p>
      <ul className="mt-3 grid grid-cols-3 gap-2 sm:gap-3">
        {list.map((s, i) => (
          <li key={s}>
            <button
              type="button"
              onClick={() => setPicked(i)}
              aria-pressed={picked === i}
              className={`flex min-h-32 w-full flex-col items-center justify-center gap-2 rounded-2xl border-2 p-2 text-center text-base leading-6 font-bold shadow-sm transition-transform hover:-translate-y-0.5 motion-reduce:transition-none sm:p-5 sm:text-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf-600 ${
                picked === i ? "border-leaf-500 bg-leaf-50" : "border-sky-200 bg-white"
              }`}
            >
              <span aria-hidden="true" className={`text-4xl sm:text-5xl ${picked === i ? "anim-wiggle" : ""}`}>
                {icons[i]}
              </span>
              {s}
            </button>
          </li>
        ))}
      </ul>
      <div aria-live="polite">{picked !== null && <MascotSays>{tips[picked]}</MascotSays>}</div>
    </>
  );
}

// ── 읽기 진행 막대 (위쪽 메뉴 아래) ─────────────────

function subscribeScroll(cb: () => void) {
  window.addEventListener("scroll", cb, { passive: true });
  window.addEventListener("resize", cb);
  return () => {
    window.removeEventListener("scroll", cb);
    window.removeEventListener("resize", cb);
  };
}
function scrollPercent() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  return max > 0 ? Math.round((window.scrollY / max) * 100) : 0;
}

export function ReadingProgress() {
  const pct = useSyncExternalStore(subscribeScroll, scrollPercent, () => 0);
  return (
    <div aria-hidden="true" className="absolute inset-x-0 -bottom-0.5 h-1.5 bg-paper-200">
      <div className="h-full rounded-r-full bg-leaf-500" style={{ width: `${pct}%` }} />
      {/* 책갈피 */}
      <span className="absolute -top-1 text-sm" style={{ left: `calc(${pct}% - 8px)` }}>
        🔖
      </span>
    </div>
  );
}

// ── 장 도장 (장 끝까지 읽으면 쾅!) ─────────────────

export function ChapterStamp({ label }: { label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [stamped, setStamped] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setStamped(true);
          addStamp(label);
          io.disconnect();
        }
      },
      { threshold: 1 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [label]);
  return (
    <div ref={ref} className="mt-8 flex min-h-24 items-center justify-center">
      {stamped ? (
        <p className="anim-stamp flex h-24 w-24 -rotate-12 flex-col items-center justify-center rounded-full border-4 border-double border-[#d1495b] text-center font-story text-[#d1495b]">
          <span className="text-sm">{label}</span>
          <span className="text-lg leading-5">
            참 잘
            <br />
            했어요
          </span>
        </p>
      ) : (
        <p className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-dashed border-paper-300 text-center font-story text-sm text-paper-300">
          도장 자리
        </p>
      )}
    </div>
  );
}
