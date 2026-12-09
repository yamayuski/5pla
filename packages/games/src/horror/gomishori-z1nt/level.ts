import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * ごみ処理場のクレーン操作室とピットの見学通路（x=-4〜4, z=0〜20）。窓の外が巨大なピット。
 * クレーン操作の看板 crane（interact）。ピットの人影 pit1〜pit4。窓の外の足場 outside。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5e5a");
  const wall = b.mat("#9a9e98");
  const ceil = b.mat("#6a6e6a");
  b.room("cab", [0, 0, 4], 8, 8, 2.8, { floor, wall, ceiling: ceil }, ["n"]);
  b.wallWithGap("glass-wall", "x", [0, 0, 8], 8, 2.8, [0, 6, 1.4], wall);
  b.box("glass", [6, 1.4, 0.05], [0, 1.5, 8.0], b.mat("#80a0b0", { alpha: 0.2, specular: 0.9 }), { collide: true }).isPickable = false;
  b.box("pit", [20, 0.2, 20], [0, -6, 18], b.mat("#2a2018"), { collide: false }).isPickable = false;
  for (let i = 0; i < 9; i++) b.box(`junk-${i}`, [2.0, 1.2, 1.6], [-8 + i * 2, -5.2 + (i % 3) * 0.3, 14 + (i % 4) * 2], b.mat(["#5a3a2a", "#3a4a4a", "#6a6a50"][i % 3] ?? "#444"), { collide: false });
  b.box("console", [3.0, 0.9, 0.9], [0, 0.45, 6.8], b.mat("#3a4048"));
  b.sign("crane", ["クレーン操作", "掴む"], [0.6, 0.25], [0, 1.0, 6.34], Math.PI, { bg: "#102030", fg: "#ffd060", glow: 0.7 });
  b.sign("weight", ["ピット残量　あなた 62kg"], [1.2, 0.3], [-3.9, 1.6, 4], Math.PI / 2 * -1 + Math.PI, { bg: "#101010", fg: "#80ff90", glow: 0.7 });
  b.lamp("cab", [0, 2.6, 4], "#d8e8d0", 0.5, 8, true);
  b.lamp("pit", [0, 3.0, 14], "#ffb060", 0.9, 14, true).light.setEnabled(false);
  const st = { skin: "#9ea29a", cloth: "#4a4a40", hair: "#050505", eyes: "#000000", height: 1.0 };
  [[-2.5, 13], [1.5, 15], [-0.5, 17], [2.5, 12]].forEach(([x, z], i) => {
    b.figure(`pit${i + 1}`, [x ?? 0, -4.4, z ?? 0], { ...st, longHair: i % 2 === 0 }, false).rotation.y = Math.PI;
  });
  b.figure("outside", [0, 0.4, 9.1], { ...st, cloth: "#c8c8c0", height: 1.1 }, false).rotation.y = 0;
  return {};
};
