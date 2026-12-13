import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山頂の観測小屋（x=-3〜3, z=0〜11）。記録計 kirokukei, 避雷針盤 hiraishin, 無線機 musenki, 日誌 nisshi, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5058");
  const wall = b.mat("#5a6068");
  const ceil = b.mat("#20242a");
  b.room("rk", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#06080c"), { locked: true, interactive: false });
  b.register("kirokukei", b.box("kirokukei", [0.9, 0.8, 0.5], [-2.2, 0.4, 3], b.mat("#708090")));
  b.register("hiraishin", b.box("hiraishin", [0.6, 0.8, 0.1], [2.8, 1.4, 4.8], b.mat("#404850")));
  b.register("musenki", b.box("musenki", [0.6, 0.4, 0.4], [-2.4, 0.9, 7.5], b.mat("#303838")));
  b.register("nisshi", b.box("nisshi", [0.4, 0.05, 0.3], [2.4, 0.95, 9], b.mat("#d8d0b8")));
  b.sign("rk-s", ["観測小屋", "落雷　本夜　十七回"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#303840", fg: "#e8f4ff" });
  b.lamp("rk", [0, 2.4, 3.3], "#d0e0ff", 0.09, 6, true);
  b.lamp("rk", [0, 2.4, 7.699999999999999], "#d0e0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("rai-kage", [-1.6, 0, 8.8], { ...fig, cloth: "#10141c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("rai-kage2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
