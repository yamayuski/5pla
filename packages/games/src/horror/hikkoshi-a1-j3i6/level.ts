import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 空になった2DKの賃貸（x=-2〜2, z=0〜12）。押入れ oshiire, 最後の段ボール danbo, 窓のカーテン curtain, 玄関の鍵箱 kagi。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#d8d4c8");
  const wall = b.mat("#e0dcd0");
  const ceil = b.mat("#6c6050");
  b.room("hk", [0, 0, 6.0], 4, 12, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010101"), { locked: true, interactive: false });
  b.register("oshiire", b.box("oshiire", [0.1, 2.0, 1.0], [-1.95, 1.0, 3], b.mat("#b0a890")));
  b.register("danbo", b.box("danbo", [0.5, 0.4, 0.5], [1.3, 0.2, 5], b.mat("#b08850")));
  b.register("curtain", b.box("curtain", [0.9, 1.8, 0.1], [0, 1.4, 8], b.mat("#9890a0")));
  b.register("kagi", b.box("kagi", [0.2, 0.3, 0.1], [1.8, 1.2, 10], b.mat("#c0a040")));
  b.sign("hk-s", ["退去立会い", "備品の破損は　敷金から　差し引きます"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#c8c0a8", fg: "#302820" });
  b.lamp("hk", [0, 2.3, 3.5999999999999996], "#f0e8d0", 0.09, 6, true);
  b.lamp("hk", [0, 2.3, 8.399999999999999], "#f0e8d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hk-hito", [0.0, 0, 10.4], { ...fig, cloth: "#0a0806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hk-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
