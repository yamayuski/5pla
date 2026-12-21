import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 川の渡し場の小屋と桟橋（x=-3〜3, z=0〜12）。舟 fune、桟橋の綱 tsuna、運賃箱 unchin2、提灯 chochin、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a4048");
  const wall = b.mat("#566068");
  const ceil = b.mat("#282c30");
  b.room("wb", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080a0c"), { locked: true, interactive: false });
  b.register("fune", b.box("fune", [1.2, 0.5, 3.0], [-1.8, 0.25, 5], b.mat("#6a5a40")));
  b.register("tsuna", b.box("tsuna", [0.15, 0.6, 0.15], [2.6, 0.3, 3], b.mat("#8a7a50")));
  b.register("unchin2", b.box("unchin2", [0.5, 0.6, 0.4], [2.4, 0.3, 6.5], b.mat("#7a6040")));
  b.register("chochin", b.box("chochin", [0.4, 0.5, 0.4], [-2.6, 1.0, 9], b.mat("#c04030")));
  b.sign("wb-s", ["渡し場", "最終便　午後九時"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#304858", fg: "#ffffff" });
  b.lamp("wb", [0, 2.8, 3.5999999999999996], "#c0d0e0", 0.09, 6, true);
  b.lamp("wb", [0, 2.8, 8.399999999999999], "#c0d0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sendo", [1.6, 0, 9.4], { ...fig, cloth: "#3a3a40", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sendo2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
