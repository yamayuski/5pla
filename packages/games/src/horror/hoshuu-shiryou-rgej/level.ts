import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 図書館の修復室（x=-2〜2, z=0〜9）。修復台 shufuku、古書 kosho、糊と刷毛 nori、書見台 shokendai、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5a40");
  const wall = b.mat("#8a7a58");
  const ceil = b.mat("#4a3c28");
  b.room("hsy", [0, 0, 4.5], 4, 9, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#18120a"), { locked: true, interactive: false });
  b.register("shufuku", b.box("shufuku", [1.8, 0.9, 0.9], [0, 0.45, 4], b.mat("#806040")));
  b.register("kosho", b.box("kosho", [0.4, 0.1, 0.3], [0.3, 0.95, 4], b.mat("#c0a070")));
  b.register("nori", b.box("nori", [0.2, 0.2, 0.2], [-0.8, 0.95, 4], b.mat("#e0d0b0")));
  b.register("shokendai", b.box("shokendai", [0.6, 1.0, 0.5], [1.6, 0.5, 6.5], b.mat("#604020")));
  b.sign("hsy-s", ["修復室", "古書　取扱注意"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#a08040", fg: "#201008" });
  b.lamp("hsy", [0, 2.4, 2.6999999999999997], "#f0d8a0", 0.09, 6, true);
  b.lamp("hsy", [0, 2.4, 6.3], "#f0d8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("mushi", [-0.8, 0, 7.4], { ...fig, cloth: "#a08060", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("mushi2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
