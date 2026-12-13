import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の杉林の作業小屋（x=-3〜3, z=0〜12）。枝打ち鉈 nata, 切り株 kirikabu, 作業梯子 hashigo, 無線機 musen, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a4a38");
  const wall = b.mat("#4a5a46");
  const ceil = b.mat("#141c12");
  b.room("sg", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040604"), { locked: true, interactive: false });
  b.register("nata", b.box("nata", [0.4, 0.05, 0.1], [-2.4, 0.9, 3], b.mat("#808890")));
  b.register("kirikabu", b.box("kirikabu", [0.8, 0.4, 0.8], [2.2, 0.2, 5], b.mat("#907048")));
  b.register("hashigo", b.box("hashigo", [0.5, 2.4, 0.1], [-2.7, 1.2, 7.5], b.mat("#907048")));
  b.register("musen", b.box("musen", [0.2, 0.3, 0.1], [2.6, 1.2, 9.5], b.mat("#303030")));
  b.sign("sg-s", ["作業小屋", "本日の作業　枝打ち四十本"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#243024", fg: "#e0ffe0" });
  b.lamp("sg", [0, 2.8, 3.5999999999999996], "#b8e0b0", 0.09, 6, true);
  b.lamp("sg", [0, 2.8, 8.399999999999999], "#b8e0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sugi-hito", [1.6, 0, 9.6], { ...fig, cloth: "#0c140c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sugi-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
