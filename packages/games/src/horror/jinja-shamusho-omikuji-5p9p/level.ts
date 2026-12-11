import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 神社の社務所（x=-3〜3, z=0〜10）。絵馬の山 ema9、お札の棚 ofuda、御神籤箱 mikuji, 障子の窓 shouji, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6c5038");
  const wall = b.mat("#8c7050");
  const ceil = b.mat("#503820");
  b.room("js", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#20140c"), { locked: true, interactive: false });
  b.register("ema9", b.box("ema9", [1.4, 0.8, 0.5], [-1.2, 0.4, 4], b.mat("#c0a070")));
  b.register("ofuda", b.box("ofuda", [1.8, 1.0, 0.2], [2.0, 1.4, 5], b.mat("#e8e0c8")));
  b.register("mikuji", b.box("mikuji", [0.4, 0.5, 0.4], [0.2, 0.25, 7], b.mat("#a03020")));
  b.register("shouji", b.box("shouji", [2.0, 1.4, 0.05], [0, 1.4, 9.85], b.mat("#f0e8d0")));
  b.sign("js-s", ["社務所", "年末　納め絵馬"], [0.8, 0.4], [0, 2.2, 9.9], Math.PI, { bg: "#f0e8d0", fg: "#602010" });
  b.lamp("js", [0, 2.4, 3], "#f0d098", 0.1, 5, true);
  b.lamp("js", [0, 2.4, 7], "#e0c088", 0.08, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("miko", [-2.0, 0, 8.4], { ...fig, cloth: "#c0c0b8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("miko2", [0, 0, 9.2], { ...fig, cloth: "#e8e4d8", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
