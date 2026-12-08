import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 体育館の式場準備（x=-7〜7, z=0〜26）。パイプ椅子の列、演台 podium（z=24）、紅白幕。
 * 数え直す看板 count1〜count3（interact）。椅子の数表示 n200 / n201 / n202。人影 s1〜s4（椅子に座る）、principal（演台）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b09060", { specular: 0.5 });
  const wall = b.mat("#8a8a80");
  const ceil = b.mat("#4a4a48");
  b.room("gym", [0, 0, 13], 14, 26, 6, { floor, wall, ceiling: ceil }, []);
  b.box("stage", [12, 0.7, 4], [0, 0.35, 24], b.mat("#6a4a30"));
  b.box("podium", [1.2, 1.1, 0.7], [0, 1.25, 24.3], b.mat("#e8e8e0"));
  b.box("curtain-l", [5.2, 4, 0.1], [-3.4, 2.7, 25.9], b.mat("#c82828"), { collide: false });
  b.box("curtain-r", [5.2, 4, 0.1], [3.4, 2.7, 25.9], b.mat("#f4f4f4"), { collide: false });
  for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) {
    b.box(`chair-${r}-${c}`, [0.45, 0.45, 0.45], [-3.75 + c * 1.5, 0.23, 5 + r * 2.4], b.mat("#8a8e96"), { collide: false });
  }
  const nn = (n: string, lines: string[], on: boolean) => { const s = b.sign(n, lines, [1.8, 0.8], [0, 2.4, 0.15], Math.PI, { bg: "#f4f0e0", fg: "#223", glow: 0.35 }); s.setEnabled(on); };
  nn("n200", ["椅子の数　200 脚", "（用意済み）"], true);
  nn("n201", ["椅子の数　201 脚", "（数え直し）"], false);
  nn("n202", ["椅子の数　202 脚", "（数え直し）"], false);
  nn("n203", ["椅子の数　　　脚", "（卒業生　201 名）"], false);
  b.sign("count1", ["椅子を数える"], [0.5, 0.18], [-3.7, 1.0, 4.6], Math.PI, { bg: "#204030", fg: "#c0ffd0", glow: 0.55 });
  b.sign("count2", ["椅子を数える"], [0.5, 0.18], [3.7, 1.0, 9.8], Math.PI, { bg: "#204030", fg: "#c0ffd0", glow: 0.55 });
  b.sign("count3", ["最後列を数える"], [0.6, 0.18], [0, 1.0, 17.8], Math.PI, { bg: "#204030", fg: "#c0ffd0", glow: 0.55 });
  for (const z of [5, 13, 21]) b.lamp("gym", [0, 5.2, z], "#fff4dc", 0.5, 12, true);
  b.lamp("podium", [0, 4.0, 24], "#ffffff", 1.0, 7, true).light.setEnabled(false);
  const st = { skin: "#a8aaa4", cloth: "#202430", hair: "#050505", eyes: "#000000", height: 0.9 };
  [[-3.75, 7.4], [0.75, 9.8], [-0.75, 14.6], [3.75, 17.0]].forEach(([x, z], i) => {
    b.figure(`s${i + 1}`, [x ?? 0, 0.45, z ?? 0], { ...st, longHair: i % 2 === 0 }, false).rotation.y = 0;
  });
  b.figure("principal", [0, 0.7, 24.9], { ...st, cloth: "#38303a", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
