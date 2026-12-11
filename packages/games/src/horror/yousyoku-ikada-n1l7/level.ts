import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 海上養殖いかだの番小屋（x=-2.5〜2.5, z=0〜10）。いけす網 ikesu、餌箱 esabako、望遠ランプ lamp5、見回り日誌 nisshi2、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5048");
  const wall = b.mat("#6a7268");
  const ceil = b.mat("#343a34");
  b.room("yi", [0, 0, 5.0], 5, 10, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#101410"), { locked: true, interactive: false });
  b.register("ikesu", b.box("ikesu", [2.4, 0.2, 1.6], [-0.5, 0.1, 6], b.mat("#183040")));
  b.register("esabako", b.box("esabako", [0.8, 0.6, 0.6], [-2.0, 0.3, 3], b.mat("#907040")));
  b.register("lamp5", b.box("lamp5", [0.3, 0.5, 0.3], [2.2, 1.2, 4], b.mat("#e0d090")));
  b.register("nisshi2", b.box("nisshi2", [0.5, 0.04, 0.4], [2.0, 0.95, 3], b.mat("#e8e0c8")));
  b.sign("yi-s", ["番小屋", "夜間見回り　二時間おき"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#2060a0", fg: "#ffffff" });
  b.lamp("yi", [0, 2.1999999999999997, 3.0], "#c8e0c0", 0.09, 6, true);
  b.lamp("yi", [0, 2.1999999999999997, 7.0], "#c8e0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("gyoshi", [1.6, 0, 8.4], { ...fig, cloth: "#303c40", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("gyoshi2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
