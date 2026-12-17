"use client";

// 집중해서 해 보는 놀이 모음
// - 숨은 알갱이 찾기, NST 순서 맞추기, 베이크아웃 온도 슬라이더, 소리 내어 읽어 주기, 스티커판
// 아무것도 저장하지 않는다 (새로고침하면 처음으로 돌아간다).

import { useEffect, useState, useSyncExternalStore } from "react";
import { MascotSays } from "./illustrations";

const GAS = ["#e76f51", "#f4a261", "#b5838d"];

// ── 도장 모음 (장 도장 ↔ 스티커판이 함께 쓰는 작은 저장소, 화면 메모리에만 있음) ──

let stamps: string[] = [];
const stampListeners = new Set<() => void>();
export function addStamp(label: string) {
  if (stamps.includes(label)) return;
  stamps = [...stamps, label];
  stampListeners.forEach((l) => l());
}
function subscribeStamps(cb: () => void) {
  stampListeners.add(cb);
  return () => {
    stampListeners.delete(cb);
  };
}
const NO_STAMPS: string[] = [];

export function StickerBoard({ labels }: { labels: string[] }) {
  const got = useSyncExternalStore(subscribeStamps, () => stamps, () => NO_STAMPS);
  const count = labels.filter((l) => got.includes(l)).length;
  const done = count === labels.length;
  return (
    <div className="mt-8 rounded-3xl border-4 border-dashed border-[#e9b949] bg-[#fffaf0] p-5 text-center">
      <p className="font-story text-xl text-[#7a5200]">
        <span aria-hidden="true">📒 </span>나의 도장판 ({count} / {labels.length})
      </p>
      <ul className="mt-4 grid grid-cols-4 gap-2">
        {labels.map((l) => {
          const on = got.includes(l);
          return (
            <li key={l} className="flex flex-col items-center gap-1">
              <span
                className={`flex h-16 w-16 items-center justify-center rounded-full text-center font-story text-xs leading-4 ${
                  on ? "anim-stamp -rotate-12 border-4 border-double border-[#d1495b] text-[#d1495b]" : "border-4 border-dashed border-paper-300 text-paper-300"
                }`}
              >
                {on ? (
                  <>
                    참 잘
                    <br />
                    했어요
                  </>
                ) : (
                  "?"
                )}
              </span>
              <span className="font-story text-sm text-leaf-900/70">{l}</span>
            </li>
          );
        })}
      </ul>
      <p aria-live="polite" className="mt-4 font-story text-lg text-leaf-700">
        {done ? "🎉 책을 끝까지 다 읽었어요! 정말 멋져요!" : "장 끝까지 읽으면 도장이 모여요."}
      </p>
    </div>
  );
}

// ── 1. 숨은 알갱이 찾기 ─────────────────────────────

// 위치는 그림 크기에 대한 % (벽지·바닥·가구에서 나오는 물질)
const HIDDEN = [
  { x: 18, y: 22, where: "벽지" },
  { x: 47, y: 14, where: "벽지" },
  { x: 72, y: 30, where: "벽지" },
  { x: 30, y: 84, where: "바닥재" },
  { x: 62, y: 88, where: "바닥재" },
  { x: 16, y: 58, where: "가구" },
  { x: 82, y: 62, where: "가구" },
];

export function FindParticles() {
  const [found, setFound] = useState<number[]>([]);
  const done = found.length === HIDDEN.length;
  const last = found.length ? HIDDEN[found[found.length - 1]].where : null;
  const say = done
    ? "다 찾았어! 이런 물질은 환기로 밖으로 내보내요."
    : last
      ? `${last}에서 나온 물질을 찾았어! 더 찾아볼까?`
      : "방 그림 속에 숨은 알갱이를 눌러서 찾아 봐!";

  return (
    <div className="mt-6 rounded-3xl border-2 border-paper-200 bg-white p-4 shadow-sm">
      <p className="flex items-center justify-between font-story text-lg text-leaf-700">
        <span>
          <span aria-hidden="true">🔎 </span>숨은 알갱이 찾기
        </span>
        <span className="rounded-full bg-leaf-100 px-3 py-0.5 text-base text-leaf-900">
          {HIDDEN.length}개 중 {found.length}개
        </span>
      </p>
      <div className="relative mt-3 overflow-hidden rounded-2xl ring-2 ring-paper-200">
        <svg viewBox="0 0 320 200" aria-hidden="true" className="block h-auto w-full">
          {/* 벽지 */}
          <rect width="320" height="160" fill="#f6efe0" />
          <g stroke="#ecdfc4" strokeWidth="2">
            {[30, 70, 110, 150, 190, 230, 270, 310].map((x) => (
              <path key={x} d={`M${x} 0 V160`} />
            ))}
          </g>
          {/* 바닥 */}
          <rect y="160" width="320" height="40" fill="#d9b98a" />
          <g stroke="#c49f6c" strokeWidth="2">
            <path d="M0 175 H320 M0 190 H320" />
          </g>
          {/* 가구: 서랍장, 옷장 */}
          <rect x="20" y="98" width="70" height="62" rx="4" fill="#b98a5c" stroke="#7a5a3a" strokeWidth="2" />
          <path d="M24 118 H86 M24 138 H86" stroke="#7a5a3a" strokeWidth="2" />
          <rect x="235" y="70" width="70" height="90" rx="4" fill="#c49f6c" stroke="#7a5a3a" strokeWidth="2" />
          <path d="M270 72 V158" stroke="#7a5a3a" strokeWidth="2" />
          {/* 창문 */}
          <rect x="130" y="40" width="60" height="50" rx="4" fill="#c3e0e6" stroke="#2a562c" strokeWidth="3" />
          <path d="M160 40 V90 M130 65 H190" stroke="#2a562c" strokeWidth="2" />
        </svg>
        {HIDDEN.map((h, i) => {
          const on = found.includes(i);
          return (
            <button
              key={i}
              type="button"
              disabled={on}
              onClick={() => setFound((f) => [...f, i])}
              aria-label={on ? `${h.where}의 알갱이, 찾았어요` : `${h.where}에 숨은 알갱이`}
              style={{ left: `${h.x}%`, top: `${h.y}%` }}
              className="absolute flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-leaf-600"
            >
              {on ? (
                <span aria-hidden="true" className="anim-pop text-2xl">
                  ✅
                </span>
              ) : (
                <span
                  aria-hidden="true"
                  className="block h-3.5 w-3.5 rounded-full opacity-70 anim-bob"
                  style={{ background: GAS[i % 3], animationDelay: `${i * 0.3}s` }}
                />
              )}
            </button>
          );
        })}
      </div>
      <div className="mt-2 flex items-center gap-2">
        <div aria-live="polite" className="flex-1">
          <MascotSays>{say}</MascotSays>
        </div>
      </div>
      {done && (
        <button
          type="button"
          onClick={() => setFound([])}
          className="mt-2 min-h-11 rounded-full border-2 border-leaf-600 px-5 font-story text-lg text-leaf-700 hover:bg-leaf-50"
        >
          다시 숨기기
        </button>
      )}
    </div>
  );
}

// ── 2. NST 순서 맞추기 ─────────────────────────────

type Step = { step: number; product: string; where: string };

export function OrderGame({ steps }: { steps: Step[] }) {
  // 섞인 순서로 보여 준다 (항상 같은 순서라 화면이 흔들리지 않음)
  const shuffled = [steps[2], steps[0], steps[1]].filter(Boolean);
  const [picked, setPicked] = useState<number[]>([]);
  const [wrong, setWrong] = useState<number | null>(null);
  const done = picked.length === steps.length;

  const pick = (s: Step) => {
    if (picked.includes(s.step)) return;
    if (s.step === picked.length + 1) {
      setPicked((p) => [...p, s.step]);
      setWrong(null);
    } else {
      setWrong(s.step);
    }
  };
  const expected = steps[picked.length];
  const say = done
    ? `정답! ${steps.map((s) => s.where.split(/[·,]/)[0]).join(" → ")} 순서예요!`
    : wrong !== null && expected
      ? `앗, 다시! 힌트: ${picked.length + 1}단계는 ${expected.where}에 써요.`
      : `${picked.length + 1}단계 제품은 무엇일까? 눌러 봐!`;

  return (
    <div className="mt-8 rounded-3xl border-2 border-paper-200 bg-white p-4 shadow-sm">
      <p className="font-story text-lg text-leaf-700">
        <span aria-hidden="true">🧩 </span>순서 맞추기: 1단계부터 차례로 눌러요
      </p>
      {/* 고른 순서 */}
      <ol className="mt-3 flex items-center justify-center gap-2" aria-label="고른 순서">
        {steps.map((s, i) => (
          <li key={s.step} className="flex items-center gap-2">
            <span
              className={`flex h-12 min-w-20 items-center justify-center rounded-xl px-2 font-story text-base ${
                picked[i] ? "bg-leaf-600 text-white" : "border-2 border-dashed border-paper-300 text-paper-300"
              }`}
            >
              {picked[i] ? steps[picked[i] - 1].product.replace("NST-", "") : `${i + 1}단계`}
            </span>
            {i < steps.length - 1 && <span aria-hidden="true" className="text-paper-300">→</span>}
          </li>
        ))}
      </ol>
      {/* 고를 제품 */}
      <ul className="mt-4 grid grid-cols-3 gap-2">
        {shuffled.map((s) => {
          const used = picked.includes(s.step);
          return (
            <li key={s.step}>
              <button
                type="button"
                onClick={() => pick(s)}
                disabled={used || done}
                className={`flex min-h-16 w-full flex-col items-center justify-center rounded-2xl border-2 px-1 font-story text-lg transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf-600 ${
                  used ? "border-paper-200 bg-paper-100 text-paper-300" : "border-sky-200 bg-sky-50 text-leaf-900 hover:-translate-y-0.5"
                } ${wrong === s.step ? "anim-wiggle border-[#e07b39]" : ""}`}
              >
                {s.product}
              </button>
            </li>
          );
        })}
      </ul>
      <div aria-live="polite">
        <MascotSays>{say}</MascotSays>
      </div>
      {done && (
        <button
          type="button"
          onClick={() => {
            setPicked([]);
            setWrong(null);
          }}
          className="mt-2 min-h-11 rounded-full border-2 border-leaf-600 px-5 font-story text-lg text-leaf-700 hover:bg-leaf-50"
        >
          다시 해 보기
        </button>
      )}
    </div>
  );
}

// ── 4. 베이크아웃 온도 슬라이더 ─────────────────────

const BAKE_DOTS = [
  [70, 60],
  [110, 100],
  [150, 55],
  [180, 110],
  [95, 130],
  [200, 70],
  [130, 80],
  [165, 135],
  [60, 110],
];

export function BakeoutPlay() {
  const [temp, setTemp] = useState(20);
  const [vented, setVented] = useState(false);
  const hot = temp >= 35;
  // 온도가 오를수록 물질이 더 많이 나온다 (20℃: 2개 → 40℃: 9개)
  const shown = Math.round(2 + ((temp - 20) / 20) * (BAKE_DOTS.length - 2));
  const say = vented
    ? "창문을 열어서 물질을 밖으로 내보냈어!"
    : hot
      ? "35~40℃가 됐어! 물질이 많이 나와. 이제 창문을 열어 내보내자!"
      : "온도계를 오른쪽으로 밀어서 방을 데워 봐!";

  return (
    <div className="mt-6 rounded-3xl border-2 border-paper-200 bg-white p-4 shadow-sm">
      <p className="font-story text-lg text-leaf-700">
        <span aria-hidden="true">🌡️ </span>직접 해 보기: 베이크아웃
      </p>
      <div className="mt-3 overflow-hidden rounded-2xl ring-2 ring-paper-200">
        <svg viewBox="0 0 320 180" aria-hidden="true" className="block h-auto w-full">
          <rect width="250" height="140" fill="#f6efe0" />
          <rect width="250" height="140" fill="#f4a261" style={{ opacity: vented ? 0 : ((temp - 20) / 20) * 0.45 }} className="motion-safe:transition-opacity motion-safe:duration-500" />
          <rect y="140" width="250" height="40" fill="#d9b98a" />
          <rect x="250" width="70" height="180" fill="#deeef1" />
          <rect x="246" width="6" height="180" fill="#c49f6c" />
          {/* 창문 */}
          <rect x="196" y="34" width="50" height="66" rx="4" fill="#c3e0e6" stroke="#2a562c" strokeWidth="3" />
          <g style={{ transformBox: "fill-box", transformOrigin: "right center", transform: vented ? "scaleX(0.12)" : "scaleX(1)" }} className="motion-safe:transition-transform motion-safe:duration-700">
            <rect x="197.5" y="35.5" width="47" height="63" rx="3" fill="#e9f5f7" stroke="#2a562c" strokeWidth="2" />
          </g>
          {/* 온도계 */}
          <rect x="24" y="30" width="16" height="90" rx="8" fill="#fff" stroke="#2a562c" strokeWidth="2.5" />
          <rect x="28" y={116 - ((temp - 15) / 25) * 80} width="8" height={((temp - 15) / 25) * 80 + 4} rx="4" fill="#e76f51" />
          <circle cx="32" cy="128" r="11" fill="#e76f51" stroke="#2a562c" strokeWidth="2.5" />
          <text x="48" y="44" className="font-story" fontSize="18" fill="#b0452c">
            {temp}℃
          </text>
          {/* 물질 */}
          {BAKE_DOTS.map(([x, y], i) => (
            <g
              key={i}
              style={{
                opacity: i < shown && !vented ? 1 : 0,
                transform: vented ? `translate(${280 - x}px, ${-30 + (i % 3) * 15}px)` : "translate(0,0)",
                transitionDelay: vented ? `${i * 0.1}s` : "0s",
              }}
              className="motion-safe:transition-[transform,opacity] motion-safe:duration-[1200ms]"
            >
              <circle cx={x} cy={y} r="6" fill={GAS[i % 3]} />
              <circle cx={x - 2} cy={y - 1} r="1" fill="#3b1f1f" />
              <circle cx={x + 2} cy={y - 1} r="1" fill="#3b1f1f" />
            </g>
          ))}
        </svg>
      </div>
      <label className="mt-3 flex items-center gap-3 font-story text-lg text-leaf-900">
        <span aria-hidden="true">❄️</span>
        <input
          type="range"
          min={20}
          max={40}
          step={1}
          value={temp}
          onChange={(e) => {
            setTemp(Number(e.target.value));
            setVented(false);
          }}
          aria-label="방 온도"
          aria-valuetext={`${temp}도`}
          className="h-11 flex-1 accent-[#e76f51]"
        />
        <span aria-hidden="true">🔥</span>
      </label>
      <button
        type="button"
        disabled={!hot || vented}
        onClick={() => setVented(true)}
        className="mt-2 flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-leaf-600 font-story text-xl text-white shadow-[0_4px_0_#2a562c] disabled:bg-paper-200 disabled:text-paper-300 disabled:shadow-none"
      >
        <span aria-hidden="true">🪟</span> 창문 열어 내보내기
      </button>
      <div aria-live="polite">
        <MascotSays>{say}</MascotSays>
      </div>
    </div>
  );
}

// ── 6. 소리 내어 읽어 주기 ─────────────────────────
// 이 기기에 깔린 한국어 목소리(localService)만 쓴다 → 글을 다른 서버로 보내지 않는다.
// 그런 목소리가 없는 기기에서는 버튼을 보여 주지 않는다. 자동으로 읽지 않는다.

function pickVoice() {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return null;
  return window.speechSynthesis.getVoices().find((v) => v.lang.toLowerCase().startsWith("ko") && v.localService) ?? null;
}
function subscribeVoices(cb: () => void) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return () => {};
  window.speechSynthesis.addEventListener("voiceschanged", cb);
  return () => window.speechSynthesis.removeEventListener("voiceschanged", cb);
}

export function ReadAloud({ lines }: { lines: string[] }) {
  const voice = useSyncExternalStore(subscribeVoices, pickVoice, () => null);
  const [speaking, setSpeaking] = useState(false);
  useEffect(() => () => window.speechSynthesis?.cancel(), []);
  if (!voice) return null;

  const toggle = () => {
    const synth = window.speechSynthesis;
    if (speaking) {
      synth.cancel();
      setSpeaking(false);
      return;
    }
    synth.cancel();
    const u = new SpeechSynthesisUtterance(lines.join(" "));
    u.voice = voice;
    u.lang = voice.lang;
    u.rate = 0.9;
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    setSpeaking(true);
    synth.speak(u);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={speaking}
      className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-sky-300 bg-sky-50 px-4 font-story text-lg text-leaf-900 hover:bg-sky-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf-600"
    >
      <span aria-hidden="true">{speaking ? "⏹️" : "🔊"}</span>
      {speaking ? "그만 읽기" : "이 장 읽어 주기"}
    </button>
  );
}
