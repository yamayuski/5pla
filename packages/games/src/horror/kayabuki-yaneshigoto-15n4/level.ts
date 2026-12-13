import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 茅葺き農家の屋根裏と足場（x=-3〜3, z=0〜12）。古い茅の束 kaya, 屋根裏の梁 hari, 木箱 hako, 道具袋 dougu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5c40");
  const wall = b.mat("#7a6c50");
  const ceil = b.mat("#30281a");
  b.room("ky", [0, 0, 6.0], 6, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0806"), { locked: true, interactive: false });
  b.register("kaya", b.box("kaya", [1.4, 1.2, 0.8], [-2.0, 0.6, 3], b.mat("#a08850")));
  b.register("hari", b.box("hari", [5.6, 0.3, 0.4], [0, 3.0, 6], b.mat("#4a3828")));
  b.register("hako", b.box("hako", [0.7, 0.5, 0.5], [2.4, 0.25, 7.5], b.mat("#6a5030")));
  b.register("dougu", b.box("dougu", [0.5, 0.4, 0.3], [-2.5, 0.2, 9], b.mat("#808060")));
  b.sign("ky-s", ["屋根裏", "葺き替え　三日目"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#503c20", fg: "#ffeccc" });
  b.lamp("ky", [0, 3.1999999999999997, 3.5999999999999996], "#ffd090", 0.09, 6, true);
  b.lamp("ky", [0, 3.1999999999999997, 8.399999999999999], "#ffd090", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kaya-obaa", [1.6, 0, 9.4], { ...fig, cloth: "#282018", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kaya-obaa2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
