"use client";

// OX 퀴즈 — 한 문제씩 풀고, 고르면 바로 맞았는지와 해설이 나온다.
// 다 풀면 "5개 중 ○개 맞혔어요" 결과를 보여준다.
import { useState } from "react";
import { quiz, sources, type OX } from "./content";
import { countCorrect, isCorrect, resultText } from "./quiz-logic";

export default function Quiz() {
  const [index, setIndex] = useState(0);
  const [choices, setChoices] = useState<(OX | null)[]>(() => quiz.map(() => null));
  const [finished, setFinished] = useState(false);

  const total = quiz.length;

  if (finished) {
    const correct = countCorrect(quiz, choices);
    const badge =
      correct === total
        ? { icon: "🎓", title: "새집 공기 박사" }
        : correct >= 3
          ? { icon: "🧭", title: "새집 공기 탐험가" }
          : { icon: "🌱", title: "새집 공기 새내기" };
    return (
      <div className="mt-6 rounded-2xl bg-sky-50 p-6 text-center" aria-live="polite">
        <p aria-hidden="true" className="anim-pop text-6xl">
          {correct === total ? "🏆" : correct >= total / 2 ? "🎉" : "💪"}
        </p>
        <p className="mt-3 text-lg text-leaf-900/80">퀴즈 결과</p>
        <p className="mt-2 text-3xl font-extrabold text-leaf-700">{resultText(total, correct)}</p>
        {/* 맞힌 만큼 별 표시 */}
        <p aria-hidden="true" className="mt-3 text-3xl tracking-widest">
          {quiz.map((_, i) => (
            <span key={i} className={i < correct ? "anim-pop inline-block" : "inline-block opacity-30 grayscale"} style={{ animationDelay: `${0.15 * (i + 1)}s` }}>
              ⭐
            </span>
          ))}
        </p>
        {/* 배지 (화면에만 보이고 저장하지 않음) */}
        <div className="anim-pop mx-auto mt-5 flex w-fit flex-col items-center" style={{ animationDelay: "0.9s" }}>
          <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full border-4 border-[#e9b949] bg-[#fff4cc] shadow-[0_4px_0_#c9952a]">
            <span aria-hidden="true" className="text-4xl">
              {badge.icon}
            </span>
            <span className="font-story text-sm text-[#7a5200]">배지 획득!</span>
          </div>
          <p className="mt-2 rounded-full bg-[#e9b949] px-4 py-1 font-story text-lg text-white">{badge.title}</p>
        </div>
        <p className="mt-4 text-lg leading-8">
          더 궁금한 점은 아래 전화 문의로 물어보세요.
        </p>
      </div>
    );
  }

  const q = quiz[index];
  const choice = choices[index];
  const answered = choice !== null;
  const correct = answered && isCorrect(q, choice);
  const isLast = index === total - 1;

  function choose(c: OX) {
    if (answered) return; // 한 번 고르면 바꾸지 않는다
    setChoices((prev) => prev.map((v, i) => (i === index ? c : v)));
  }

  function next() {
    if (isLast) setFinished(true);
    else setIndex((i) => i + 1);
  }

  return (
    <div className="mt-6 rounded-2xl border border-sky-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-base font-bold text-leaf-600">
          {index + 1} / {total} 문제
        </p>
        {/* 진행 점: 지나온 문제는 맞음(초록)·틀림(주황)으로 표시 */}
        <div aria-hidden="true" className="flex gap-1.5">
          {quiz.map((qq, i) => {
            const c = choices[i];
            const color =
              c === null ? (i === index ? "bg-sky-500" : "bg-sky-200") : isCorrect(qq, c) ? "bg-leaf-500" : "bg-amber-400";
            return <span key={i} className={`h-3 w-3 rounded-full ${color}`} />;
          })}
        </div>
      </div>
      <p className="mt-3 text-xl leading-9 font-bold">{q.question}</p>

      {/* O / X 버튼 */}
      <div className="mt-6 grid grid-cols-2 gap-3" role="group" aria-label="O 또는 X 고르기">
        {(["O", "X"] as const).map((c) => {
          const picked = choice === c;
          return (
            <button
              key={c}
              type="button"
              onClick={() => choose(c)}
              disabled={answered}
              aria-pressed={picked}
              aria-label={c === "O" ? "O, 맞다" : "X, 아니다"}
              className={`min-h-20 rounded-2xl border-4 text-4xl font-extrabold transition-colors ${picked ? "anim-pop" : ""} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf-600 ${
                picked
                  ? "border-leaf-600 bg-leaf-600 text-white"
                  : "border-sky-200 bg-sky-50 text-leaf-700 enabled:hover:border-leaf-500"
              } disabled:cursor-default`}
            >
              {c}
            </button>
          );
        })}
      </div>

      {/* 바로 해설 */}
      <div aria-live="polite">
        {answered && (
          <div key={index} className={`anim-pop mt-6 rounded-2xl p-5 ${correct ? "bg-leaf-50" : "bg-amber-50"}`}>
            <p className={`flex items-center gap-2 text-xl font-extrabold ${correct ? "text-leaf-700" : "text-amber-900"}`}>
              <span aria-hidden="true" className="text-3xl">
                {correct ? "🎉" : "💡"}
              </span>
              {correct ? "맞았어요!" : `아쉬워요. 정답은 ${q.answer}예요.`}
            </p>
            <p className="mt-2 text-lg leading-8">{q.explanation}</p>
            <p className="mt-2 text-sm text-leaf-900/60">
              출처:{" "}
              <a
                href={sources[q.source].url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2"
              >
                {sources[q.source].name}
              </a>
            </p>
          </div>
        )}
      </div>

      {answered && (
        <button
          type="button"
          onClick={next}
          className="mt-6 inline-flex min-h-12 items-center rounded-full bg-leaf-600 px-7 text-lg font-bold text-white shadow-md hover:bg-leaf-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf-600"
        >
          {isLast ? "결과 보기" : "다음 문제"}
        </button>
      )}
    </div>
  );
}
