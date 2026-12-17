// 놀이 규칙 자동 검사 (순서 맞추기·베이크아웃·알갱이 찾기·도장판)
import { describe, expect, it } from "vitest";
import { nst } from "../app/content";
import { addFound, BAKE_READY, bakeoutShown, createStampStore, pickInOrder } from "../app/play-logic";

describe("NST 순서 맞추기", () => {
  it("1 → 2 → 3 순서로 누르면 모두 맞는다", () => {
    let r = pickInOrder([], 1);
    r = pickInOrder(r.picked, 2);
    r = pickInOrder(r.picked, 3);
    expect(r).toEqual({ picked: [1, 2, 3], wrong: null });
  });
  it("순서가 틀리면 추가하지 않고 틀린 단계를 알려 준다", () => {
    expect(pickInOrder([], 3)).toEqual({ picked: [], wrong: 3 });
    expect(pickInOrder([1], 3)).toEqual({ picked: [1], wrong: 3 });
  });
  it("이미 고른 단계를 다시 눌러도 바뀌지 않는다", () => {
    expect(pickInOrder([1], 1)).toEqual({ picked: [1], wrong: null });
  });
  it("게임 단계 수가 실제 NST 단계 수(3)와 같다", () => {
    expect(nst.steps.map((s) => s.step)).toEqual([1, 2, 3]);
  });
});

describe("베이크아웃 온도 슬라이더", () => {
  it("온도가 오를수록 물질이 줄지 않고 늘어난다", () => {
    let prev = -1;
    for (let t = 20; t <= 40; t++) {
      const n = bakeoutShown(t, 9);
      expect(n).toBeGreaterThanOrEqual(prev);
      prev = n;
    }
  });
  it("20℃는 최소(2개), 40℃는 모두(9개), 범위 밖 값은 끝값으로", () => {
    expect(bakeoutShown(20, 9)).toBe(2);
    expect(bakeoutShown(40, 9)).toBe(9);
    expect(bakeoutShown(-5, 9)).toBe(2);
    expect(bakeoutShown(99, 9)).toBe(9);
  });
  it("내보내기 버튼은 확정 글의 35~40℃에 맞춰 35℃부터 켜진다", () => {
    expect(BAKE_READY).toBe(35);
  });
});

describe("숨은 알갱이 찾기", () => {
  it("같은 알갱이를 두 번 세지 않는다", () => {
    expect(addFound(addFound([], 2), 2)).toEqual([2]);
    expect(addFound([2], 5)).toEqual([2, 5]);
  });
});

describe("도장판", () => {
  it("같은 장 도장은 한 번만 모이고, 바뀔 때마다 알려 준다", () => {
    const store = createStampStore();
    let calls = 0;
    const off = store.subscribe(() => calls++);
    store.add("제1장");
    store.add("제1장");
    store.add("제2장");
    expect(store.get()).toEqual(["제1장", "제2장"]);
    expect(calls).toBe(2);
    off();
    store.add("제3장");
    expect(calls).toBe(2);
  });
});
