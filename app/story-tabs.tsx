"use client";

// 탭으로 한 장씩 보여 주는 상자 (휴대폰에서 길이를 줄이기 위해)
// - 제2장 NST 3단계 제품 카드, 제1장 "집에서 할 수 있는 일"에 쓴다
// 탭 안의 내용은 page.tsx에서 만들어 넘겨받는다.

import { useState, type ReactNode } from "react";

// top: 위 작은 글자(또는 그림 아이콘 — icon이 true면 크게)
export type StoryTab = { top: string; main: string; sub?: string; tone?: string; icon?: boolean };

export default function StoryTabs({
  idPrefix,
  label,
  hint,
  tabs,
  panels,
}: {
  idPrefix: string;
  label: string;
  hint: string;
  tabs: StoryTab[];
  panels: ReactNode[];
}) {
  const [active, setActive] = useState(0);
  const next = tabs[active + 1];
  return (
    <div className="mt-6">
      <p className="font-story text-lg text-leaf-700">
        <span aria-hidden="true">👆 </span>
        {hint}
      </p>
      <div role="tablist" aria-label={label} className="mt-3 grid gap-2" style={{ gridTemplateColumns: `repeat(${tabs.length}, minmax(0, 1fr))` }}>
        {tabs.map((t, i) => (
          <button
            key={t.main}
            type="button"
            role="tab"
            id={`${idPrefix}-tab-${i}`}
            aria-selected={active === i}
            aria-controls={`${idPrefix}-panel-${i}`}
            onClick={() => setActive(i)}
            className={`flex min-h-16 flex-col items-center justify-center rounded-2xl border-2 px-1 font-story leading-5 transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf-600 ${
              active === i
                ? `${t.tone ?? "bg-leaf-100 border-leaf-300"} -translate-y-0.5 text-leaf-900 shadow-[0_4px_0_#efe3c6]`
                : "border-paper-200 bg-white text-leaf-900/60"
            }`}
          >
            <span aria-hidden={t.icon || undefined} className={t.icon ? "text-2xl leading-8" : "text-sm"}>{t.top}</span>
            <span className="text-base whitespace-nowrap">{t.main}</span>
            {t.sub && <span className="text-xs">{t.sub}</span>}
          </button>
        ))}
      </div>
      {panels.map((p, i) => (
        <div
          key={i}
          role="tabpanel"
          id={`${idPrefix}-panel-${i}`}
          aria-labelledby={`${idPrefix}-tab-${i}`}
          hidden={active !== i}
          className="mt-4"
        >
          {p}
        </div>
      ))}
      {next && (
        <button
          type="button"
          onClick={() => setActive(active + 1)}
          className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-leaf-600 px-5 font-story text-lg text-leaf-700 hover:bg-leaf-50"
        >
          다음: {next.main} <span aria-hidden="true">→</span>
        </button>
      )}
    </div>
  );
}
