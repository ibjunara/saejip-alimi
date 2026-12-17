// 작업 9 검사 1: OX 퀴즈 채점이 맞는지
import { describe, expect, it } from "vitest";
import { quiz, type OX } from "../app/content";
import { countCorrect, isCorrect, resultText } from "../app/quiz-logic";

describe("OX 퀴즈 채점", () => {
  it("문제가 5개다", () => {
    expect(quiz).toHaveLength(5);
  });

  it("모든 답을 맞히면 5개", () => {
    const allRight = quiz.map((q) => q.answer);
    expect(countCorrect(quiz, allRight)).toBe(5);
  });

  it("모든 답을 틀리면 0개", () => {
    const allWrong = quiz.map((q): OX => (q.answer === "O" ? "X" : "O"));
    expect(countCorrect(quiz, allWrong)).toBe(0);
  });

  it("고르지 않은 문제는 틀린 것으로 센다", () => {
    expect(countCorrect(quiz, quiz.map(() => null))).toBe(0);
  });

  it("한 문제의 정답 여부를 맞게 판단한다", () => {
    expect(isCorrect({ answer: "O" }, "O")).toBe(true);
    expect(isCorrect({ answer: "O" }, "X")).toBe(false);
  });

  it("결과 문장을 만든다", () => {
    expect(resultText(5, 3)).toBe("5개 중 3개 맞혔어요");
  });
});
