import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 稲荷の参道（x=-3〜3, z=0〜12）。鳥居 torii4、狐の石像 kitsune、賽銭箱 saisen、絵馬掛け ema、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a2a1c");
  const wall = b.mat("#8a3a28");
  const ceil = b.mat("#2c2018");
  b.room("in", [0, 0, 6.0], 6, 12, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0c0806"), { locked: true, interactive: false });
  b.register("torii4", b.box("torii4", [2.0, 2.6, 0.2], [0, 1.3, 3], b.mat("#c03020")));
  b.register("kitsune", b.box("kitsune", [0.5, 0.9, 0.5], [-2.4, 0.45, 5.5], b.mat("#b8b0a0")));
  b.register("saisen", b.box("saisen", [0.8, 0.6, 0.6], [2.2, 0.3, 8], b.mat("#604020")));
  b.register("ema", b.box("ema", [1.0, 0.8, 0.1], [-2.6, 1.4, 9.5], b.mat("#c8a060")));
  b.sign("in-s", ["稲荷", "奥の社まで　あと三百本"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#c03020", fg: "#fff0e0" });
  b.lamp("in", [0, 3.4, 3.5999999999999996], "#ffb070", 0.09, 6, true);
  b.lamp("in", [0, 3.4, 8.399999999999999], "#ffb070", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kitsunemen", [1.6, 0, 9.4], { ...fig, cloth: "#e0e0e0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kitsunemen2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
