import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 除雪車の運転席と車外の待避所（x=-5〜5, z=0〜14）。運転席 cab（register）、無線機 radio（register）、
 * 雪の壁 wall-a / wall-b（register）、ブレード操作 lever（register）、出口 exit-door（運転席の扉）。
 * 人影 snowman は雪の壁の奥、walker は待避所の端。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#e8f0f8");
  const wall = b.mat("#a8b8c8");
  const ceil = b.mat("#14202a");
  b.room("sekisetsu", [0, 0, 7.0], 10, 14, 5.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 10, 5.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#d0a020"), { locked: true, interactive: false });
  b.register("cab", b.box("cab", [2.0, 1.4, 1.8], [0, 0.7, 2.6], b.mat("#d0a020")));
  b.register("radio", b.box("radio", [0.4, 0.3, 0.3], [-1.4, 1.0, 2.2], b.mat("#202020")));
  b.register("lever", b.cylinder("lever", 0.05, 0.6, [1.4, 1.1, 2.2], b.mat("#8a1a1a")));
  b.register("wall-a", b.box("wall-a", [3.0, 2.0, 1.4], [-2.5, 1.0, 7], b.mat("#f4f8ff")));
  b.register("wall-b", b.box("wall-b", [3.0, 2.2, 1.4], [2.5, 1.1, 10], b.mat("#f4f8ff")));
  b.sign("sign", ["通行止め", "この先　冬期閉鎖"], [1.4, 0.7], [4.95, 1.8, 5], -Math.PI / 2, { bg: "#d03020", fg: "#fff" });
  b.lamp("sekisetsu", [0, 3.0, 3], "#ffd080", 0.35, 9, true);
  b.lamp("sekisetsu", [0, 3.0, 10], "#a0c0ff", 0.25, 9, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("snowman", [-2.5, 0, 8.3], { ...fig, skin: "#f0f4fa", cloth: "#e8eef6", hair: "#e0e8f0", height: 1.15 }, false).rotation.y = Math.PI;
  b.figure("walker", [4.0, 0, 12.5], { ...fig, cloth: "#606a78", height: 0.95 }, false).rotation.y = Math.PI;
  return {};
};
