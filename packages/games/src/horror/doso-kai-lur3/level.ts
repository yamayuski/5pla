import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 宴会場（x=-6〜6, z=0〜14）。受付の名札台 tags（register）、出席簿 list（register）、円卓 table-0〜2、
 * スクリーンの集合写真 photo（sign）、出口 exit-door。人影 guest は円卓、classmate は壁際。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a2a2a");
  const wall = b.mat("#d8c8a8");
  const ceil = b.mat("#e8dcc0");
  b.room("banquet", [0, 0, 7], 12, 14, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 12, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#4a3a2a"), { locked: true, interactive: false });
  b.register("tags", b.box("tags", [1.2, 0.9, 0.5], [-2.5, 0.45, 1.8], b.mat("#e8e0d0")));
  b.register("list", b.box("list", [0.5, 0.05, 0.35], [-2.2, 0.95, 1.8], b.mat("#f4f4f0")));
  for (let i = 0; i < 3; i++) {
    b.box("table-" + i, [1.6, 0.75, 1.6], [-3 + i * 3, 0.38, 7], b.mat("#f0e8d8"));
  }
  b.sign("photo", ["卒業アルバム", "三年二組　四十二名"], [3, 1.6], [0, 2.0, 13.94], Math.PI, { bg: "#f0f0e8", fg: "#222" });
  b.sign("welcome", ["二十年ぶりの再会", "同窓会　受付"], [1.6, 0.5], [-5.95, 1.8, 5], Math.PI / 2, { bg: "#fff0d8", fg: "#a02020" });
  b.lamp("banquet", [-3, 3.1, 5], "#ffe0b0", 0.4, 10, true);
  b.lamp("banquet", [3, 3.1, 10], "#ffe0b0", 0.4, 10, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("guest", [0, 0, 8.6], { ...fig, cloth: "#3a3a4a" }, false).rotation.y = Math.PI;
  b.figure("classmate", [5.4, 0, 8], { ...fig, cloth: "#4a4a3a", height: 1.05 }, false).rotation.y = -Math.PI / 2;
  return {};
};
