"use client";

// 움직이는 그림 설명(움짤) 4가지 — GIF처럼 계속 반복되지만, 코드로 그린 그림이라 가볍고 선명하다.
// 9초를 3장면(3초씩)으로 나눠, 그림과 아래 설명 번호가 함께 바뀐다. 움직임은 globals.css의 s-* 클래스.
// "움직임 줄이기"를 켠 사람에게는 멈춘 채로 보여 주고, ▶ 버튼을 눌러야 움직인다.

import { useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import { nst } from "./content";

const REDUCE = "(prefers-reduced-motion: reduce)";
function subscribe(cb: () => void) {
  const m = window.matchMedia(REDUCE);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
}
function useReducedMotion() {
  return useSyncExternalStore(subscribe, () => window.matchMedia(REDUCE).matches, () => false);
}

// 움짤 틀: 그림 + 재생/멈춤 버튼 + 장면 설명(지금 장면의 번호가 초록으로 빛난다)
function MotionScene({ title, label, captions, children }: { title: string; label: string; captions: string[]; children: ReactNode }) {
  const reduced = useReducedMotion();
  const [choice, setChoice] = useState<boolean | null>(null);
  const playing = choice ?? !reduced;
  return (
    <figure className="scene mt-6 overflow-hidden rounded-3xl border-2 border-paper-200 bg-white shadow-sm" data-playing={playing}>
      <div className="relative">
        <svg viewBox="0 0 320 200" role="img" aria-label={label} className="block h-auto w-full">
          {children}
        </svg>
        <button
          type="button"
          onClick={() => setChoice(!playing)}
          className="absolute right-3 bottom-3 inline-flex min-h-11 items-center gap-1 rounded-full bg-white/95 px-4 font-story text-base text-leaf-700 shadow ring-2 ring-paper-200 hover:bg-paper-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf-600"
        >
          {playing ? "⏸ 멈추기" : "▶ 움직여 보기"}
        </button>
      </div>
      <figcaption className="border-t-2 border-paper-200 bg-paper-50 p-4">
        <p className="font-story text-lg text-leaf-700">
          <span aria-hidden="true">🎬 </span>
          {title}
        </p>
        <ol className="mt-2 space-y-1">
          {captions.map((c, i) => (
            <li
              key={c}
              className="s-cap flex gap-3 rounded-xl border-2 border-transparent px-3 py-2 text-base leading-6"
              // 3초마다 다음 번호가 빛나도록 시작 시점을 어긋나게 한다
              style={{ animationDelay: `${i * 3 - 9}s` }}
            >
              <span className="font-story text-lg text-leaf-600">{i + 1}</span>
              <span>{c}</span>
            </li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
}

// ── 공통 그림 조각 ──────────────────────────────

const GAS = ["#e76f51", "#f4a261", "#b5838d"];

// 떠오르는 물질 알갱이 (작은 얼굴이 있는 동그라미)
function Particle({ x, y, i, cls = "s-rise" }: { x: number; y: number; i: number; cls?: string }) {
  return (
    <g className={cls} style={{ animationDelay: `${(i * 0.45) % 3}s` }}>
      <circle cx={x} cy={y} r={5.5} fill={GAS[i % 3]} />
      <circle cx={x - 1.8} cy={y - 1} r={0.9} fill="#3b1f1f" />
      <circle cx={x + 1.8} cy={y - 1} r={0.9} fill="#3b1f1f" />
    </g>
  );
}

// 방: 벽지 + 바닥 (창문 자리는 오른쪽)
function Room({ outside = true }: { outside?: boolean }) {
  return (
    <>
      <rect x="0" y="0" width="320" height="200" fill="#deeef1" />
      <rect x="0" y="0" width={outside ? 250 : 320} height="150" fill="#f6efe0" />
      {/* 벽지 무늬 */}
      {Array.from({ length: outside ? 12 : 16 }, (_, k) => (
        <rect key={k} x={10 + k * 20} y="0" width="6" height="150" fill="#efe3c6" />
      ))}
      {/* 바닥 */}
      <rect x="0" y="150" width={outside ? 250 : 320} height="50" fill="#d9b98a" />
      <path d={`M0 170 H${outside ? 250 : 320} M0 188 H${outside ? 250 : 320}`} stroke="#c49f6c" strokeWidth="2" />
      {outside && (
        <>
          {/* 바깥: 나무와 잔디 */}
          <rect x="250" y="160" width="70" height="40" fill="#9eba79" />
          <rect x="292" y="120" width="6" height="42" fill="#8a6a4a" />
          <circle cx="295" cy="112" r="16" fill="#5e9b4c" />
          <rect x="246" y="0" width="6" height="200" fill="#c49f6c" />
        </>
      )}
    </>
  );
}

// 창문 (오른쪽 벽). openCls 클래스가 창문 유리를 옆으로 밀어 연다.
function Window({ openCls }: { openCls: string }) {
  return (
    <g>
      <rect x="200" y="40" width="46" height="62" rx="4" fill="#c3e0e6" stroke="#2a562c" strokeWidth="3" />
      <g className={openCls} style={{ transformOrigin: "right center" }}>
        <rect x="201.5" y="41.5" width="43" height="59" rx="3" fill="#e9f5f7" stroke="#2a562c" strokeWidth="2" />
        <path d="M223 42 V100" stroke="#2a562c" strokeWidth="2" />
      </g>
    </g>
  );
}

// 가구 (서랍장)
function Cabinet({ x = 24, y = 96 }: { x?: number; y?: number }) {
  return (
    <g>
      <rect x={x} y={y} width="64" height="54" rx="4" fill="#b98a5e" stroke="#7a5532" strokeWidth="2.5" />
      <path d={`M${x} ${y + 18} H${x + 64} M${x} ${y + 36} H${x + 64}`} stroke="#7a5532" strokeWidth="2" />
      {[9, 27, 45].map((d) => (
        <circle key={d} cx={x + 32} cy={y + d} r="2.4" fill="#ffd166" />
      ))}
    </g>
  );
}

// 캐릭터 (사용자가 준 그림). 셋째 장면에서 땀방울과 냄새 물결이 나타나 불편한 모습을 보여 준다.
function MascotInScene({ x, y, uneasyCls }: { x: number; y: number; uneasyCls: string }) {
  return (
    <g>
      <image href="/mascot.webp" x={x - 28} y={y - 64} width="56" height="64" />
      <g className={uneasyCls}>
        <path d={`M${x + 26} ${y - 58} q4 7 0 10 q-4 -3 0 -10 Z`} fill="#7cc6e0" stroke="#3e8fa6" strokeWidth="1" />
        <g fill="none" stroke="#b5838d" strokeWidth="2.2" strokeLinecap="round">
          <path className="s-float" d={`M${x - 34} ${y - 50} q-4 -5 0 -10 t0 -10`} />
          <path className="s-float" d={`M${x - 42} ${y - 40} q-4 -5 0 -10 t0 -10`} style={{ animationDelay: "0.5s" }} />
        </g>
      </g>
    </g>
  );
}

// ── 움짤 ① 새집에서 물질이 나와요 (이론) ─────────────

export function TheoryScene() {
  return (
    <MotionScene
      title="움직이는 그림: 새집 공기 속에서는?"
      label="새집의 벽지, 바닥, 가구에서 눈에 보이지 않는 물질이 공기 속으로 나오고, 캐릭터가 불편해하는 움직이는 그림"
      captions={["새로 지은 집이에요. 벽지, 바닥, 가구가 새것이에요.", "눈에 보이지 않는 물질이 공기 속으로 나와요.", "냄새가 나거나 몸이 불편해질 수 있어요."]}
    >
      <Room outside={false} />
      <Cabinet x={30} y={96} />
      {/* 새것 반짝이 (첫 장면) */}
      <g className="s-show1" fill="#ffd166">
        <path d="M120 60 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 Z" />
        <path d="M60 80 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2 Z" />
        <path d="M180 140 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2 Z" />
      </g>
      {/* 물질 (둘째 장면부터) */}
      <g className="s-show23">
        {[
          [140, 70],
          [170, 100],
          [200, 60],
          [230, 110],
          [50, 92],
          [72, 92],
          [110, 148],
          [150, 148],
          [260, 148],
          [280, 80],
        ].map(([x, y], i) => (
          <Particle key={i} x={x} y={y} i={i} />
        ))}
      </g>
      <MascotInScene x={150} y={152} uneasyCls="s-show3" />
    </MotionScene>
  );
}

// ── 움짤 ② 창문을 열어 환기해요 ─────────────────────

export function VentScene() {
  return (
    <MotionScene
      title="움직이는 그림: 환기"
      label="창문을 열면 바람이 통하면서 집 안의 물질이 밖으로 나가는 움직이는 그림"
      captions={["집 안 공기 속에 물질이 떠다녀요.", "앞뒤 창문을 모두 열어요.", "바람이 통하면 물질이 밖으로 나가요."]}
    >
      <Room />
      <Cabinet />
      <Window openCls="s-open2" />
      {/* 바람 */}
      <g className="s-show23" fill="none" stroke="#3e8fa6" strokeWidth="3" strokeLinecap="round" strokeDasharray="7 7">
        <path className="s-wind" d="M100 66 q40 -10 80 0 t90 -6" />
        <path className="s-wind" d="M100 86 q40 8 80 0 t90 4" />
      </g>
      <g className="s-out3">
        {[
          [110, 70],
          [140, 110],
          [170, 60],
          [120, 130],
          [180, 120],
          [150, 85],
        ].map(([x, y], i) => (
          <Particle key={i} x={x} y={y} i={i} cls="s-float" />
        ))}
      </g>
    </MotionScene>
  );
}

// ── 움짤 ③ 베이크아웃 ─────────────────────────────

export function BakeoutScene() {
  return (
    <MotionScene
      title="움직이는 그림: 베이크아웃"
      label="문과 창문을 닫고 난방으로 온도를 올리면 물질이 많이 나오고, 창문을 열어 내보내는 움직이는 그림"
      captions={["문과 창문을 모두 닫아요.", "난방으로 실내 온도를 35~40℃까지 올려요.", "창문을 열어 환기해요."]}
    >
      <Room />
      {/* 따뜻해지는 방 */}
      <rect className="s-warm" x="0" y="0" width="250" height="200" fill="#f4a261" />
      <Window openCls="s-open3" />
      {/* 온도계 */}
      <g>
        <rect x="34" y="40" width="16" height="84" rx="8" fill="#ffffff" stroke="#2a562c" strokeWidth="2.5" />
        <rect className="s-heat" x="38" y="48" width="8" height="72" rx="4" fill="#e76f51" style={{ transformOrigin: "center bottom" }} />
        <circle cx="42" cy="130" r="12" fill="#e76f51" stroke="#2a562c" strokeWidth="2.5" />
        <text x="60" y="58" className="s-show23 font-story" fontSize="18" fill="#b0452c">
          35~40℃
        </text>
      </g>
      {/* 난방 물결 (바닥) */}
      <g className="s-show2" fill="none" stroke="#e76f51" strokeWidth="2.5" strokeLinecap="round">
        <path className="s-float" d="M90 145 q5 -8 0 -16 t0 -16" />
        <path className="s-float" d="M130 145 q5 -8 0 -16 t0 -16" style={{ animationDelay: "0.6s" }} />
        <path className="s-float" d="M170 145 q5 -8 0 -16 t0 -16" style={{ animationDelay: "1.2s" }} />
      </g>
      <g className="s-out3">
        {[
          [100, 80],
          [150, 70],
        ].map(([x, y], i) => (
          <Particle key={i} x={x} y={y} i={i} cls="s-float" />
        ))}
        {/* 데우면 더 많이 나와요 */}
        <g className="s-show23">
          {[
            [90, 110],
            [125, 95],
            [175, 105],
            [140, 125],
            [190, 75],
            [115, 60],
          ].map(([x, y], i) => (
            <Particle key={i} x={x} y={y} i={i + 2} cls="s-float" />
          ))}
        </g>
      </g>
    </MotionScene>
  );
}

// ── 움짤 ④ NST공법 3단계 (회사 설명) ─────────────────

const absorb = (dx: number, dy: number) => ({ "--dx": `${dx}px`, "--dy": `${dy}px` }) as CSSProperties;

export function NstScene() {
  return (
    <MotionScene
      title="움직이는 그림: NST공법 3단계"
      label="1단계 NST-S200을 붓으로 가구에 발라 막을 만들고, 2단계 NST-F100을 수납장에 뿌려 물질을 붙잡고, 3단계 NST-S100이 빛을 받아 벽의 물질을 이산화탄소와 물로 바꾸는 움직이는 그림"
      captions={nst.steps.map((s) => `${s.step}단계 ${s.product}(${s.role}): ${s.flow.join(" → ")}`)}
    >
      <rect x="0" y="0" width="320" height="200" fill="#f6efe0" />
      <rect x="0" y="160" width="320" height="40" fill="#d9b98a" />

      {/* 1단계: 붓으로 발라 막을 만들어요 */}
      <g className="s-show1">
        <text x="160" y="26" textAnchor="middle" className="font-story" fontSize="17" fill="#8a4a1c">
          1단계 NST-S200 · 차단
        </text>
        <rect x="90" y="80" width="140" height="80" rx="6" fill="#b98a5e" stroke="#7a5532" strokeWidth="3" />
        <path d="M90 120 H230" stroke="#7a5532" strokeWidth="2.5" />
        {/* 점점 생기는 투명 막 */}
        <rect className="s-coat" x="86" y="72" width="148" height="10" rx="5" fill="#f4a261" opacity="0.9" style={{ transformOrigin: "left center" }} />
        {/* 붓 */}
        <g className="s-brush">
          <rect x="80" y="40" width="8" height="30" rx="3" fill="#8a6a4a" transform="rotate(-25 84 55)" />
          <path d="M88 66 l10 6 -6 6 -10 -6 Z" fill="#f4a261" stroke="#8a4a1c" strokeWidth="1.5" />
        </g>
        {[110, 140, 170, 200].map((x, i) => (
          <g key={x} className="s-blocked" style={{ animationDelay: `${i * 0.5}s` }}>
            <circle cx={x} cy="100" r="5.5" fill={GAS[i % 3]} />
          </g>
        ))}
      </g>

      {/* 2단계: 닫힌 공간에 뿌려 물질을 붙잡아요 */}
      <g className="s-show2">
        <text x="160" y="26" textAnchor="middle" className="font-story" fontSize="17" fill="#2a562c">
          2단계 NST-F100 · 흡착·탈취
        </text>
        <rect x="100" y="46" width="160" height="114" rx="6" fill="#fff8ec" stroke="#7a5532" strokeWidth="3" />
        <path d="M100 103 H260" stroke="#7a5532" strokeWidth="3" />
        {/* 분무기 */}
        <g>
          <rect x="30" y="92" width="26" height="44" rx="6" fill="#5e9b4c" stroke="#2a562c" strokeWidth="2" />
          <rect x="36" y="78" width="14" height="16" rx="3" fill="#457439" />
          <path d="M50 82 h14" stroke="#2a562c" strokeWidth="4" strokeLinecap="round" />
        </g>
        <g className="s-spray" fill="#9eba79">
          <circle cx="76" cy="80" r="2.5" />
          <circle cx="86" cy="74" r="2" />
          <circle cx="88" cy="86" r="2.5" />
          <circle cx="98" cy="80" r="2" />
        </g>
        {/* 그물처럼 붙잡는 면 */}
        <g stroke="#5e9b4c" strokeWidth="1.6" opacity="0.8">
          {[214, 224, 234, 244].map((x) => (
            <path key={x} d={`M${x} 52 V156`} />
          ))}
          {[62, 78, 94, 116, 132, 148].map((y) => (
            <path key={y} d={`M208 ${y} H252`} />
          ))}
        </g>
        {[
          [120, 70, 100, -4],
          [150, 88, 70, -10],
          [130, 130, 90, 0],
          [170, 145, 55, -6],
        ].map(([x, y, dx, dy], i) => (
          <g key={i} className="s-absorb" style={{ ...absorb(dx, dy), animationDelay: `${i * 0.5}s` }}>
            <circle cx={x} cy={y} r="5.5" fill={GAS[i % 3]} />
          </g>
        ))}
        {/* 솔(숲)향 */}
        <g className="s-rise">
          <text x="150" y="40" fontSize="14">🌲</text>
        </g>
      </g>

      {/* 3단계: 빛을 받아 물질을 이산화탄소와 물로 바꿔요 */}
      <g className="s-show3">
        <text x="160" y="26" textAnchor="middle" className="font-story" fontSize="17" fill="#1f5566">
          3단계 NST-S100 · 흡착·분해
        </text>
        <circle cx="40" cy="62" r="18" fill="#ffd166" />
        <g className="s-ray" stroke="#ffd166" strokeWidth="4" strokeLinecap="round">
          <path d="M64 70 L150 96" />
          <path d="M60 86 L150 128" />
        </g>
        <rect x="160" y="40" width="120" height="120" fill="#e3f1f4" stroke="#3e8fa6" strokeWidth="3" />
        <text x="220" y="154" textAnchor="middle" className="font-story" fontSize="12" fill="#1f5566">
          벽
        </text>
        {[
          [185, 76],
          [220, 106],
          [250, 72],
          [200, 132],
        ].map(([x, y], i) => (
          <g key={i}>
            <g className="s-shrink" style={{ animationDelay: `${i * 0.6}s` }}>
              <circle cx={x} cy={y} r="5.5" fill={GAS[i % 3]} />
            </g>
            <g className="s-rise" style={{ animationDelay: `${i * 0.6 + 1}s` }}>
              <text x={x - 10} y={y} fontSize="10" className="font-story" fill="#3e8fa6">
                {i % 2 === 0 ? "CO₂" : "H₂O"}
              </text>
            </g>
          </g>
        ))}
      </g>
    </MotionScene>
  );
}
