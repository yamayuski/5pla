import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 冬山の無人小屋（x=-3〜3, z=0〜10）。無線機 musen10、薪ストーブ stove2、登山者名簿 meibo7、ベッド bed3、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a4a2c");
  const wall = b.mat("#8a6a48");
  const ceil = b.mat("#4a3220");
  b.room("kd", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#1a1008"), { locked: true, interactive: false });
  b.register("musen10", b.box("musen10", [0.6, 0.4, 0.3], [-2.4, 1.0, 3], b.mat("#303030")));
  b.register("stove2", b.box("stove2", [0.7, 0.9, 0.7], [2.2, 0.45, 4], b.mat("#383030")));
  b.register("meibo7", b.box("meibo7", [0.4, 0.04, 0.3], [-2.4, 1.25, 4.2], b.mat("#e8e0c8")));
  b.register("bed3", b.box("bed3", [1.0, 0.5, 2.0], [2.1, 0.25, 8], b.mat("#908070")));
  b.sign("kd-s", ["山小屋", "定時連絡　二十二時"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#c0a060", fg: "#301808" });
  b.lamp("kd", [0, 2.4, 3.0], "#f0c080", 0.09, 6, true);
  b.lamp("kd", [0, 2.4, 7.0], "#f0c080", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tozansha", [1.8, 0, 8.6], { ...fig, cloth: "#c04020", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tozansha2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
