import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山頂の狼煙小屋（x=-3〜3, z=0〜11）。火床 hidoko, 薪棚 makidana, 見張り台帳 daichou, 風見 kazami, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a3c30");
  const wall = b.mat("#605040");
  const ceil = b.mat("#2a2018");
  b.room("nr", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0806"), { locked: true, interactive: false });
  b.register("hidoko", b.box("hidoko", [1.2, 0.4, 1.2], [-1.8, 0.2, 3], b.mat("#4a3c34")));
  b.register("makidana", b.box("makidana", [0.5, 1.6, 1.8], [2.6, 0.8, 4.5], b.mat("#6a5030")));
  b.register("daichou", b.box("daichou", [0.4, 0.05, 0.3], [-2.5, 0.95, 7], b.mat("#d8d0b0")));
  b.register("kazami", b.box("kazami", [0.2, 1.8, 0.2], [2.6, 0.9, 8.5], b.mat("#585048")));
  b.sign("nr-s", ["狼煙台", "火の番　交代なし"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#503820", fg: "#ffe8c0" });
  b.lamp("nr", [0, 2.5999999999999996, 3.3], "#ffb060", 0.09, 6, true);
  b.lamp("nr", [0, 2.5999999999999996, 7.699999999999999], "#ffb060", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("taimatsu-hito", [1.7, 0, 8.8], { ...fig, cloth: "#201810", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("taimatsu-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
