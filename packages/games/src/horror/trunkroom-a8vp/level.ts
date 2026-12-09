import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 屋内型トランクルームの通路（x=-1.3〜1.3, z=0〜24）。両側にシャッター式の小部屋 u101〜u106。
 * 自分の部屋 u104 の看板を interact。突き当たりに非常口 exit。人影 shade は通路の奥。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5a58");
  const wall = b.mat("#b0b4b0");
  const ceil = b.mat("#c8ccc8");
  const shut = b.mat("#8a909a", { specular: 0.5 });
  b.room("corr", [0, 0, 12], 2.6, 24, 2.6, { floor, wall, ceiling: ceil }, ["n"]);
  b.wallWithGap("end", "x", [0, 0, 24], 2.6, 2.6, [0, 1.0, 2.1], wall);
  b.door("exit", [-0.5, 0, 24], 1.0, 2.1, 0, b.mat("#4a6a4a"), { locked: true, interactive: false });
  b.sign("exit-sign", ["非常口"], [0.6, 0.2], [0, 2.3, 23.95], 0, { bg: "#106030", fg: "#e0ffe0", glow: 0.9 });
  ["101", "102", "103", "104", "105", "106"].forEach((n, i) => {
    const z = 3.5 + i * 3.4;
    const side = i % 2 ? 1 : -1;
    b.box(`shutter-${n}`, [0.1, 2.0, 1.6], [side * 1.25, 1.0, z], shut, { collide: false });
    b.sign(`u${n}`, [`${n}`, "シャッター"], [0.4, 0.22], [side * 1.18, 1.9, z], side > 0 ? -Math.PI / 2 : Math.PI / 2, { bg: "#f0f0e0", fg: "#222", glow: 0.5 });
  });
  b.sign("map", ["ご利用案内", "あなたの部屋　104"], [0.9, 0.5], [0, 1.6, 0.15], Math.PI, { bg: "#e8e8e0", fg: "#222", glow: 0.15 });
  for (let i = 0; i < 4; i++) b.lamp("corr", [0, 2.4, 3 + i * 6], "#e8f0e8", 0.45, 7, true);
  b.lamp("room104", [0.8, 2.4, 10.4], "#fff0d0", 0.6, 4, true).light.setEnabled(false);
  const st = { skin: "#a8aaa6", cloth: "#38383c", hair: "#050505", eyes: "#000000", height: 1.0, longHair: true };
  b.figure("shade", [0, 0, 16.5], st, false).rotation.y = Math.PI;
  b.figure("inside", [1.8, 0, 10.4], { ...st, cloth: "#d8d8d0" }, false).rotation.y = Math.PI / 2 * -1 - Math.PI / 2 + Math.PI;
  return {};
};
