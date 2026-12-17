import type { ReactNode } from "react";

// 직접 그린 그림(SVG) 모음 — 외부 이미지 없이 그려서 저작권 걱정이 없다.
// 움직임은 globals.css의 anim-* 클래스로 넣고, "움직임 줄이기" 설정을 켠 사람에게는 멈춘다.

// 첫 화면 그림: 창문을 열자 집 안의 나쁜 공기가 바람을 타고 나가는 모습
export function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 320 220"
      role="img"
      aria-label="창문을 열어 집 안의 공기를 바깥으로 내보내는 집 그림"
      className="h-auto w-full max-w-sm"
    >
      {/* 하늘 */}
      <rect x="0" y="0" width="320" height="220" rx="28" fill="#deeef1" />

      {/* 해 (웃는 얼굴) */}
      <g className="anim-bob" style={{ animationDelay: "0.4s" }}>
        <circle cx="268" cy="44" r="22" fill="#ffd166" />
        <circle cx="261" cy="40" r="2.4" fill="#7a5c00" />
        <circle cx="275" cy="40" r="2.4" fill="#7a5c00" />
        <path d="M260 49 q8 7 16 0" stroke="#7a5c00" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      </g>

      {/* 구름 */}
      <g className="anim-cloud" fill="#ffffff">
        <ellipse cx="72" cy="46" rx="26" ry="14" />
        <ellipse cx="94" cy="40" rx="18" ry="13" />
        <ellipse cx="52" cy="50" rx="14" ry="10" />
      </g>

      {/* 땅 */}
      <path d="M0 182 Q80 166 160 178 T320 176 V192 Q320 220 292 220 H28 Q0 220 0 192 Z" fill="#9eba79" />

      {/* 나무 */}
      <rect x="38" y="128" width="9" height="54" rx="3" fill="#8a6a4a" />
      <circle cx="42" cy="118" r="22" fill="#5e9b4c" />
      <circle cx="28" cy="130" r="14" fill="#457439" />
      <circle cx="56" cy="130" r="14" fill="#457439" />

      {/* 집 */}
      <rect x="110" y="104" width="112" height="80" rx="6" fill="#ffffff" stroke="#2a562c" strokeWidth="3" />
      <path d="M98 110 L166 58 L234 110 Z" fill="#3e8fa6" stroke="#23647a" strokeWidth="3" strokeLinejoin="round" />
      {/* 문 */}
      <rect x="152" y="142" width="28" height="42" rx="6" fill="#457439" />
      <circle cx="174" cy="164" r="2.4" fill="#ffd166" />
      {/* 왼쪽 창문 (닫힘) */}
      <rect x="122" y="118" width="24" height="22" rx="3" fill="#c3e0e6" stroke="#2a562c" strokeWidth="2.5" />
      <path d="M134 118 V140 M122 129 H146" stroke="#2a562c" strokeWidth="2" />
      {/* 오른쪽 창문 (열림) */}
      <rect x="186" y="118" width="24" height="22" rx="3" fill="#f3f8f9" stroke="#2a562c" strokeWidth="2.5" />
      <path d="M210 118 L222 114 V144 L210 140 Z" fill="#c3e0e6" stroke="#2a562c" strokeWidth="2" strokeLinejoin="round" />

      {/* 바람 */}
      <g fill="none" stroke="#3e8fa6" strokeWidth="3" strokeLinecap="round">
        <path className="anim-wind" d="M226 124 q20 -6 34 -2 t30 -6" strokeDasharray="7 7" />
        <path className="anim-wind" d="M226 136 q22 4 38 -2 t28 2" strokeDasharray="7 7" style={{ animationDelay: "0.3s" }} />
      </g>

      {/* 집 안에서 나가는 물질 (작은 알갱이) */}
      <g>
        <circle className="anim-drift" cx="214" cy="128" r="4" fill="#e76f51" />
        <circle className="anim-drift" cx="214" cy="132" r="3.2" fill="#f4a261" style={{ animationDelay: "0.8s" }} />
        <circle className="anim-drift" cx="214" cy="126" r="3.6" fill="#b5838d" style={{ animationDelay: "1.6s" }} />
        <circle className="anim-drift" cx="214" cy="134" r="2.8" fill="#e76f51" style={{ animationDelay: "2.4s" }} />
      </g>
    </svg>
  );
}

// 이야기를 들려주는 캐릭터 "새싹이" (장식용 그림)
export function Sprout({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 92" aria-hidden="true" className={className}>
      {/* 잎 두 장 */}
      <path d="M40 30 C30 8 10 10 8 18 C18 30 32 32 40 30 Z" fill="#5e9b4c" stroke="#2a562c" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M40 30 C50 6 72 8 74 16 C64 30 48 32 40 30 Z" fill="#9eba79" stroke="#2a562c" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M40 30 V40" stroke="#2a562c" strokeWidth="3" strokeLinecap="round" />
      {/* 얼굴 */}
      <circle cx="40" cy="62" r="26" fill="#e0edd8" stroke="#2a562c" strokeWidth="2.5" />
      <ellipse cx="31" cy="60" rx="3" ry="3.6" fill="#1b3a1d" />
      <ellipse cx="49" cy="60" rx="3" ry="3.6" fill="#1b3a1d" />
      <circle cx="32" cy="58.5" r="1" fill="#fff" />
      <circle cx="50" cy="58.5" r="1" fill="#fff" />
      <ellipse cx="24" cy="68" rx="4.5" ry="3" fill="#f4a3a3" opacity="0.7" />
      <ellipse cx="56" cy="68" rx="4.5" ry="3" fill="#f4a3a3" opacity="0.7" />
      <path d="M34 70 Q40 76 46 70" stroke="#1b3a1d" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    </svg>
  );
}

// 새싹이 말풍선
export function SproutSays({ children }: { children: ReactNode }) {
  return (
    <div className="mt-5 flex items-end gap-3">
      <Sprout className="anim-bob h-16 w-14 shrink-0" />
      <p className="relative rounded-3xl rounded-bl-md border-2 border-paper-300 bg-white px-5 py-3 font-story text-lg leading-7 text-leaf-700 shadow-sm">
        {children}
      </p>
    </div>
  );
}

// 칸 사이의 물결 구분선 (언덕 모양)
export function WaveDivider({ from, to }: { from: string; to: string }) {
  return (
    <div aria-hidden="true" style={{ background: from }} className="-mb-px">
      <svg viewBox="0 0 1200 60" preserveAspectRatio="none" className="block h-8 w-full sm:h-12">
        <path d="M0 30 Q150 0 300 30 T600 30 T900 30 T1200 30 V60 H0 Z" fill={to} />
      </svg>
    </div>
  );
}

// 이론 칸 그림 요약: 새집 → 물질이 나와요 → 창문 열어 환기
export function AirFlowStrip() {
  const steps = [
    { icon: "🏠", text: "새집 자재에서" },
    { icon: "💨", text: "물질이 나와요" },
    { icon: "🪟", text: "창문 열어 환기!" },
  ];
  return (
    <ol className="mt-6 grid grid-cols-3 items-stretch gap-2 sm:gap-4" aria-label="그림으로 보는 새집증후군">
      {steps.map((s, i) => (
        <li key={s.text} className="relative flex flex-col items-center rounded-2xl bg-sky-50 px-2 py-4 text-center">
          <span aria-hidden="true" className="anim-bob text-4xl sm:text-5xl" style={{ animationDelay: `${i * 0.3}s` }}>
            {s.icon}
          </span>
          <span className="mt-2 text-sm font-bold leading-5 sm:text-base">{s.text}</span>
          {i < steps.length - 1 && (
            <span aria-hidden="true" className="absolute top-1/2 -right-2 z-10 -translate-y-1/2 text-lg text-leaf-600 sm:-right-3">
              ▶
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}
