import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 閉店したアーケード商店街の一本道（x=-2.5〜2.5, z=0〜50）。両側にシャッター sh1〜sh8。
 * 張り紙の看板 poster1〜poster3（interact）。アーケード灯 group arc。突き当たりの出口 gate。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6a68");
  const wall = b.mat("#8a8a88");
  const ceil = b.mat("#3a3a3c");
  const shut = b.mat("#7a8088", { specular: 0.5 });
  b.room("arcade", [0, 0, 25], 5, 50, 3.4, { floor, wall, ceiling: ceil }, ["n"]);
  b.wallWithGap("gate-wall", "x", [0, 0, 50], 5, 3.4, [0, 2.2, 2.4], wall);
  b.door("gate", [-1.1, 0, 50], 2.2, 2.4, 0, b.mat("#4a4a52"), { locked: true, interactive: false });
  b.sign("gate-sign", ["出口"], [0.8, 0.25], [0, 2.9, 49.95], 0, { bg: "#106030", fg: "#e0ffe0", glow: 0.9 });
  for (let i = 0; i < 8; i++) {
    const z = 5 + i * 5.5;
    const side = i % 2 ? 1 : -1;
    b.box(`shutter-${i + 1}`, [0.1, 2.6, 3.0], [side * 2.4, 1.3, z], shut, { collide: false });
    const s = b.sign(`sh${i + 1}`, ["閉店", "ありがとうございました"], [0.7, 0.3], [side * 2.33, 1.5, z], side > 0 ? -Math.PI / 2 : Math.PI / 2, { bg: "#e8e0c8", fg: "#331", glow: 0.35 });
    void s;
  }
  [[8, 1], [24, -1], [38, 1]].forEach(([z, side], i) => {
    b.sign(`poster${i + 1}`, [["尋ね人", "昨日の夕方から", "この先　行き止まり"][i] ?? "", ["（あなたの写真）", "探しています", "戻れません"][i] ?? ""], [0.6, 0.8], [(side ?? 1) * 2.3, 1.5, (z ?? 0) + 1.2], (side ?? 1) > 0 ? -Math.PI / 2 : Math.PI / 2, { bg: "#f4f0e0", fg: "#a01010", glow: 0.35 });
  });
  for (let i = 0; i < 7; i++) b.lamp("arc", [0, 3.0, 4 + i * 7], "#d8e0f0", 0.4, 8, true);
  b.lamp("exitlamp", [0, 2.8, 48], "#ff3020", 0.9, 8, true).light.setEnabled(false);
  const st = { skin: "#a8aaa6", cloth: "#383830", hair: "#050505", eyes: "#000000", height: 1.0, longHair: true };
  b.figure("s1", [1.4, 0, 12.0], st, false).rotation.y = Math.PI * 1.5;
  b.figure("s2", [-1.4, 0, 28.0], { ...st, longHair: false }, false).rotation.y = Math.PI / 2;
  b.figure("keeper", [0, 0, 46.5], { ...st, cloth: "#d8d0b0", height: 1.12 }, false).rotation.y = Math.PI;
  return {};
};
