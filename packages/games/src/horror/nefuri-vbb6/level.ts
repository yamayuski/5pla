import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 旅館の大部屋（x=-4〜4, z=0〜10）。布団 futon, 障子 shoji, 床の間 tokonoma, 荷物 nimotsu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b8a888");
  const wall = b.mat("#6a5a48");
  const ceil = b.mat("#0a0806");
  b.room("nf", [0, 0, 5.0], 8, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010101"), { locked: true, interactive: false });
  b.register("futon", b.box("futon", [1.0, 0.25, 2.0], [-1.5, 0.12, 3.0], b.mat("#d8d0c0")));
  b.register("shoji", b.box("shoji", [1.6, 1.8, 0.1], [3.8, 0.9, 5.0], b.mat("#e8e0d0")));
  b.register("tokonoma", b.box("tokonoma", [1.2, 1.0, 0.5], [-3.6, 0.5, 7.0], b.mat("#705030")));
  b.register("nimotsu", b.box("nimotsu", [0.8, 0.4, 0.5], [2.0, 0.2, 2.0], b.mat("#304050")));
  b.sign("nf-s", ["大部屋", "消灯　二十二時　見回り　先生"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#0a0806", fg: "#ffd8a0" });
  b.lamp("nf", [0, 2.4, 3.0], "#ffd8a0", 0.09, 6, true);
  b.lamp("nf", [0, 2.4, 7.0], "#ffd8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("nf-hito", [0.0, 0, 8.4], { ...fig, cloth: "#040302", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("nf-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
