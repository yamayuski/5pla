import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 畑の迷路（x=-8〜8, z=0〜30）。茎の壁（高い箱）で作った簡単な折れ曲がり通路。
 * 道標 mark1〜mark4（interact）。出口 exit-sign、茎の間に人影 w1〜w3。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const soil = b.mat("#3a2e1e");
  const stalk = b.mat("#6a7a30");
  b.box("field", [18, 0.1, 34], [0, -0.05, 15], soil);
  const wall = (n: string, x: number, z: number, w: number, d: number) => b.box(n, [w, 3.2, d], [x, 1.6, z], stalk);
  wall("w-w", -8.2, 15, 0.8, 34);
  wall("w-e", 8.2, 15, 0.8, 34);
  wall("w-n", 0, 32, 17, 0.8);
  wall("w-s", 0, -2, 17, 0.8);
  wall("m1", -4, 6, 8, 0.8);
  wall("m2", 4, 11, 8, 0.8);
  wall("m3", -4, 16, 8, 0.8);
  wall("m4", 4, 21, 8, 0.8);
  wall("m5", -4, 26, 8, 0.8);
  [[6, 1], [11, 2], [16, 3], [21, 4]].forEach(([z, n]) => {
    const side = (n ?? 1) % 2 ? 1 : -1;
    b.sign(`mark${n}`, ["出口まで", ["あと 150m", "あと 100m", "あと 100m", "あと 150m"][(n ?? 1) - 1] ?? ""], [0.7, 0.35], [side * 1.2, 1.4, (z ?? 0) - 0.5], Math.PI, { bg: "#f0e8c0", fg: "#331", glow: 0.45 });
  });
  b.box("exit-post", [0.2, 3, 0.2], [0, 1.5, 30.5], b.mat("#6a4a2a"));
  b.sign("exit-sign", ["出口"], [0.9, 0.35], [0, 2.8, 30.4], Math.PI, { bg: "#d8c8a0", fg: "#331", glow: 0.45 });
  b.lamp("field", [0, 3.4, 5], "#e8e0b0", 0.25, 10, true);
  b.lamp("field", [0, 3.4, 17], "#e8e0b0", 0.25, 10, true);
  b.lamp("exit", [0, 2.6, 30], "#ff4020", 0.9, 7, true).light.setEnabled(false);
  const st = { skin: "#9ca098", cloth: "#4a4a38", hair: "#050505", eyes: "#000000", height: 1.0 };
  [[0, 8.5], [-2, 13.5], [2.5, 18.5]].forEach(([x, z], i) => {
    b.figure(`w${i + 1}`, [x ?? 0, 0, z ?? 0], st, false).rotation.y = Math.PI;
  });
  b.figure("scare", [0, 0, 29.4], { ...st, cloth: "#c8b060", height: 1.2, longHair: true }, false).rotation.y = Math.PI;
  return {};
};
