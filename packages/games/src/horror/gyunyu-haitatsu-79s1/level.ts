import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 牛乳販売店の冷蔵庫室（x=-3〜3, z=0〜12）。瓶ケース bin1, 冷蔵庫 reizouko2, 配達カバン kaban, 台帳 daicho3, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#586870");
  const wall = b.mat("#708088");
  const ceil = b.mat("#2c363c");
  b.room("gh", [0, 0, 6.0], 6, 12, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080c10"), { locked: true, interactive: false });
  b.register("bin1", b.box("bin1", [0.8, 0.5, 0.6], [-2.3, 0.25, 3], b.mat("#c0d0d8")));
  b.register("reizouko2", b.box("reizouko2", [1.0, 1.8, 0.8], [2.3, 0.9, 4.5], b.mat("#e0e0e0")));
  b.register("kaban", b.box("kaban", [0.5, 0.4, 0.2], [-2.5, 0.8, 8], b.mat("#806040")));
  b.register("daicho3", b.box("daicho3", [0.4, 0.05, 0.3], [2.4, 0.95, 9.5], b.mat("#d8d0b0")));
  b.sign("gh-s", ["冷蔵庫室", "配達　午前四時"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#406070", fg: "#f0ffff" });
  b.lamp("gh", [0, 2.5, 3.5999999999999996], "#e0f4ff", 0.09, 6, true);
  b.lamp("gh", [0, 2.5, 8.399999999999999], "#e0f4ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("bin-hito", [1.5, 0, 9.6], { ...fig, cloth: "#e8f0f4", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("bin-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
