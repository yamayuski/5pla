import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * ハロウィンの夜の商店街（x=-4〜4, z=0〜44）。両側に飾りの店先。仮装の人影 c1〜c6 は通りに立つ。
 * 看板 pumpkin1〜pumpkin4（interact：お菓子をもらう）。本物の人影 real は群衆に混ざる。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const road = b.mat("#303034");
  const wall = b.mat("#5a4a3a");
  b.box("road", [8, 0.1, 48], [0, -0.05, 20], road);
  for (const sx of [-1, 1]) {
    b.box(`shops-${sx}`, [4, 4.5, 48], [sx * 6, 2.25, 20], wall);
    b.box(`awning-${sx}`, [1.6, 0.2, 48], [sx * 3.6, 3.2, 20], b.mat("#c86010"), { collide: false });
  }
  b.box("end", [8, 4.5, 0.4], [0, 2.25, 45], wall);
  b.box("start", [8, 4.5, 0.4], [0, 2.25, -3], wall);
  [6, 16, 26, 36].forEach((z, i) => {
    const side = i % 2 ? 1 : -1;
    b.cylinder(`pk-${i}`, 0.7, 0.8, [side * 3.0, 0.35, z], b.mat("#e87810", { emissive: "#703008" }), { collide: false });
    b.sign(`pumpkin${i + 1}`, ["Trick or Treat", "お菓子をもらう"], [0.8, 0.3], [side * 3.0, 1.2, z], Math.PI, { bg: "#201008", fg: "#ff9030", glow: 0.9 });
    b.lamp("shop", [side * 3.2, 2.6, z], "#ff9040", 0.55, 8, true);
  });
  b.sign("rule", ["本日の仮装パレード", "仮装をしていない方は　ご遠慮ください"], [1.4, 0.5], [-2.8, 1.4, 2], Math.PI, { bg: "#f4ecd8", fg: "#331", glow: 0.35 });
  b.lamp("end", [0, 3.0, 43], "#ffffff", 0.9, 7, true).light.setEnabled(false);
  const costumes = ["#8a2030", "#2a5a2a", "#4a3a6a", "#c8b030", "#303040", "#a05020"];
  costumes.forEach((c, i) => {
    b.figure(`c${i + 1}`, [(i % 2 ? 1 : -1) * 1.2, 0, 9 + i * 4.5], { skin: i % 3 === 0 ? "#6a8a4a" : "#c8b0a0", cloth: c, hair: "#101010", eyes: "#101010", height: 1.0, longHair: i % 2 === 0 }, false).rotation.y = Math.PI;
  });
  b.figure("real", [0.2, 0, 7], { skin: "#a8aaa6", cloth: "#d8d4c8", hair: "#050505", eyes: "#000000", height: 1.05, longHair: true }, false).rotation.y = Math.PI;
  b.figure("front", [0, 0, 43.0], { skin: "#a8aaa6", cloth: "#d8d4c8", hair: "#050505", eyes: "#000000", height: 1.1, longHair: true }, false).rotation.y = Math.PI;
  return {};
};
