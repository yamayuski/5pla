import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 簗場の番小屋（x=-3〜3, z=0〜12）。簗 yana, 網 ami, 提灯 chouchin2, 魚籠 biku, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#486058");
  const wall = b.mat("#688078");
  const ceil = b.mat("#243430");
  b.room("yn2", [0, 0, 6.0], 6, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060c0c"), { locked: true, interactive: false });
  b.register("yana", b.box("yana", [1.8, 0.3, 1.2], [-1.8, 0.15, 3.5], b.mat("#807048")));
  b.register("ami", b.box("ami", [1.0, 1.4, 0.1], [2.8, 1.4, 5], b.mat("#a0a090")));
  b.register("chouchin2", b.box("chouchin2", [0.4, 0.5, 0.4], [-2.5, 1.5, 8], b.mat("#d06030")));
  b.register("biku", b.box("biku", [0.4, 0.5, 0.4], [2.5, 0.25, 9], b.mat("#706040")));
  b.sign("yn2-s", ["簗場", "夜網　禁止"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#406858", fg: "#f0fff8" });
  b.lamp("yn2", [0, 2.5999999999999996, 3.5999999999999996], "#c0f0d8", 0.09, 6, true);
  b.lamp("yn2", [0, 2.5999999999999996, 8.399999999999999], "#c0f0d8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kawa-h", [-1.6, 0, 9.4], { ...fig, cloth: "#304838", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kawa-h2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
