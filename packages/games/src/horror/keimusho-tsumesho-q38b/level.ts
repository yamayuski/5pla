import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 旧刑務所の独房棟（x=-2.5〜2.5, z=0〜12）。巡回簿 junkai、鍵束 kagi5、九番房 bou9、点呼板 tenko3、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#68686a");
  const wall = b.mat("#8c8c8e");
  const ceil = b.mat("#4c4c50");
  b.room("km", [0, 0, 6.0], 5, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#161618"), { locked: true, interactive: false });
  b.register("junkai", b.box("junkai", [0.5, 0.04, 0.4], [-1.8, 0.95, 3], b.mat("#e8e0c8")));
  b.register("kagi5", b.box("kagi5", [0.4, 0.5, 0.1], [2.4, 1.4, 4.5], b.mat("#a09060")));
  b.register("bou9", b.box("bou9", [0.9, 2.0, 0.1], [-2.4, 1.0, 7.5], b.mat("#404044")));
  b.register("tenko3", b.box("tenko3", [0.8, 0.5, 0.1], [2.4, 1.8, 9], b.mat("#d8d4c0")));
  b.sign("km-s", ["独房棟", "夜間巡回　30分ごと"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#406070", fg: "#ffffff" });
  b.lamp("km", [0, 2.8, 3.5999999999999996], "#e0e0d0", 0.09, 6, true);
  b.lamp("km", [0, 2.8, 8.399999999999999], "#e0e0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shuujin", [1.8, 0, 9.6], { ...fig, cloth: "#585860", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shuujin2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
