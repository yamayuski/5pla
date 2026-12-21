import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 町工場（x=-3〜3, z=0〜12）。旋盤 senban, 切粉の山 kirikuzu, 工具棚 kogutana, 作業日報 nippo, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6a64");
  const wall = b.mat("#8a8a82");
  const ceil = b.mat("#40403a");
  b.room("mk", [0, 0, 6.0], 6, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0c0c08"), { locked: true, interactive: false });
  b.register("senban", b.box("senban", [1.4, 1.2, 0.8], [-2.2, 0.6, 4], b.mat("#506070")));
  b.register("kirikuzu", b.box("kirikuzu", [0.8, 0.4, 0.8], [2.3, 0.2, 4], b.mat("#a0a0a0")));
  b.register("kogutana", b.box("kogutana", [0.4, 1.6, 1.6], [2.8, 0.8, 8], b.mat("#7a7a70")));
  b.register("nippo", b.box("nippo", [0.4, 0.05, 0.3], [-2.4, 0.95, 8.5], b.mat("#e0d8c0")));
  b.sign("mk-s", ["工場", "安全第一　機械は止めて帰ること"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#c0a020", fg: "#201800" });
  b.lamp("mk", [0, 3.0, 3.5999999999999996], "#fff0c0", 0.09, 6, true);
  b.lamp("mk", [0, 3.0, 8.399999999999999], "#fff0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shokunin", [1.6, 0, 9.4], { ...fig, cloth: "#2a2824", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shokunin2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
