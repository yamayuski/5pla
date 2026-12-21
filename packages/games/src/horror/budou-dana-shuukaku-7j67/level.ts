import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 葡萄園の棚の下と管理小屋（x=-3〜3, z=0〜12）。葡萄の房 budou, 収穫籠 kago3, 剪定鋏 hasami, 糖度計 toudo, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#504860");
  const wall = b.mat("#605878");
  const ceil = b.mat("#241c2c");
  b.room("bd", [0, 0, 6.0], 6, 12, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#06040a"), { locked: true, interactive: false });
  b.register("budou", b.box("budou", [2.4, 0.5, 0.6], [-1.2, 1.8, 3], b.mat("#503060")));
  b.register("kago3", b.box("kago3", [0.7, 0.5, 0.7], [2.4, 0.25, 4.5], b.mat("#907850")));
  b.register("hasami", b.box("hasami", [0.3, 0.04, 0.1], [-2.5, 0.95, 7.5], b.mat("#909090")));
  b.register("toudo", b.box("toudo", [0.3, 0.3, 0.2], [2.5, 1.0, 9.5], b.mat("#c0c0c0")));
  b.sign("bd-s", ["管理小屋", "収穫　三十房　糖度　二十四"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#403058", fg: "#f4e8ff" });
  b.lamp("bd", [0, 2.1999999999999997, 3.5999999999999996], "#d8c0f0", 0.09, 6, true);
  b.lamp("bd", [0, 2.1999999999999997, 8.399999999999999], "#d8c0f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("budou-hito", [1.6, 0, 9.4], { ...fig, cloth: "#201830", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("budou-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
