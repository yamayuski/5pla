import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古着屋の店内（x=-3〜3, z=0〜12）。ハンガーラック rack、試着室のカーテン curtain、値札 nefuda、姿見 mirror3、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a4438");
  const wall = b.mat("#a89c88");
  const ceil = b.mat("#807868");
  b.room("fg", [0, 0, 6.0], 6, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#383028"), { locked: true, interactive: false });
  b.register("rack", b.box("rack", [1.6, 1.6, 0.4], [-2.4, 0.8, 4], b.mat("#887860")));
  b.register("curtain", b.box("curtain", [1.2, 2.0, 0.08], [2.4, 1.0, 8], b.mat("#6a2838")));
  b.register("nefuda", b.box("nefuda", [0.3, 0.4, 0.04], [-2.9, 1.4, 7], b.mat("#e8e0b0")));
  b.register("mirror3", b.box("mirror3", [1.0, 1.8, 0.05], [0, 1.0, 11.9], b.mat("#a0b0b8")));
  b.sign("fg-s", ["古着", "一点もの"], [0.8, 0.4], [-2.95, 2.3, 9.5], Math.PI / 2, { bg: "#201810", fg: "#f0d8a0" });
  b.lamp("fg", [0, 2.6, 4], "#ffe0b0", 0.18, 7, true);
  b.lamp("fg", [0, 2.6, 9], "#ffd8a8", 0.16, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("manekin", [-1.6, 0, 9], { ...fig, cloth: "#605850", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kyaku4", [0, 0, 11.0], { ...fig, cloth: "#483838", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
