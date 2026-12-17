// OX 퀴즈 채점 계산 — 화면과 분리해서 자동 검사(Vitest)로 확인할 수 있게 둔다.
import type { OX } from "./content";

type Question = { answer: OX };

// 고른 답이 정답인지
export function isCorrect(question: Question, choice: OX): boolean {
  return question.answer === choice;
}

// 맞힌 개수 (아직 고르지 않은 문제(null)는 틀린 것으로 센다)
export function countCorrect(questions: Question[], choices: (OX | null)[]): number {
  return questions.reduce((sum, q, i) => {
    const c = choices[i];
    return c != null && isCorrect(q, c) ? sum + 1 : sum;
  }, 0);
}

// 결과 문장: "5개 중 3개 맞혔어요"
export function resultText(total: number, correct: number): string {
  return `${total}개 중 ${correct}개 맞혔어요`;
}
