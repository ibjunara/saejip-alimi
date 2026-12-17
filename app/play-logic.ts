// 놀이의 규칙 (화면과 분리 — tests/play.test.ts에서 자동 검사)

// NST 순서 맞추기: 다음 순서가 맞으면 추가, 틀리면 틀린 단계를 알려 준다
export function pickInOrder(picked: number[], step: number): { picked: number[]; wrong: number | null } {
  if (picked.includes(step)) return { picked, wrong: null };
  if (step === picked.length + 1) return { picked: [...picked, step], wrong: null };
  return { picked, wrong: step };
}

// 베이크아웃: 온도가 오를수록 보이는 물질 수가 늘어난다 (20℃ → 최소, 40℃ → 모두)
export const BAKE_MIN = 20;
export const BAKE_MAX = 40;
export const BAKE_READY = 35; // 이 온도부터 "창문 열어 내보내기"를 누를 수 있다
export function bakeoutShown(temp: number, total: number, min = 2): number {
  const t = Math.min(BAKE_MAX, Math.max(BAKE_MIN, temp));
  return Math.round(min + ((t - BAKE_MIN) / (BAKE_MAX - BAKE_MIN)) * (total - min));
}

// 숨은 알갱이 찾기: 같은 알갱이를 두 번 세지 않는다
export function addFound(found: number[], i: number): number[] {
  return found.includes(i) ? found : [...found, i];
}

// 도장 모음: 같은 장 도장은 한 번만, 모은 순서대로
export function createStampStore() {
  let stamps: string[] = [];
  const listeners = new Set<() => void>();
  return {
    get: () => stamps,
    add(label: string) {
      if (stamps.includes(label)) return;
      stamps = [...stamps, label];
      listeners.forEach((l) => l());
    },
    subscribe(cb: () => void) {
      listeners.add(cb);
      return () => {
        listeners.delete(cb);
      };
    },
  };
}
