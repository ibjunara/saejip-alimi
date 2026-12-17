// 작업 9 검사 2: 앱에 보이는 글에 금지 표현이 없는지 (PRD 5번 "AI가 지킬 규칙")
import { describe, expect, it } from "vitest";
import * as content from "../app/content";

// 과장 표현 + 의료 진단처럼 보이는 표현
const forbidden = [
  "100%",
  "완벽",
  "영구",
  "평생 보장",
  "근본적",
  "국내 유일",
  "국내 최초",
  "제로",
  "완전 제거",
  "완전 차단",
  "치료",
  "완치",
  "진단합니다",
  "진단 결과",
];

// content.ts의 모든 글을 하나의 문자열로 모은다
const allText = JSON.stringify(content);

describe("금지 표현 검사", () => {
  it.each(forbidden)("'%s' 표현이 없다", (word) => {
    expect(allText).not.toContain(word);
  });

  it("병원 진료 안내가 있다", () => {
    expect(allText).toContain("병원 진료를 먼저 받으세요");
  });

  it("시험 결과에는 시험 조건이 함께 있다", () => {
    expect(content.nst.testResult.condition).toContain("집 전체가 아니라");
    // 제품별 시험 결과도 모두 조건이 함께 있어야 한다
    for (const step of content.nst.steps) {
      if ("test" in step && step.test) expect(step.test.condition).toContain("집 전체가 아니라");
    }
  });

  it("이론·증상 글에는 출처가 붙어 있다", () => {
    for (const p of content.theory.points) {
      expect(content.sources[p.source].url).toMatch(/^https:\/\//);
    }
    expect(content.sources[content.symptoms.source].url).toMatch(/^https:\/\//);
  });
});
