import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 廃校舎の屋上の貯水タンク梯子と屋上（x=-3〜3, z=0〜12）。鉄梯子 hashigo, 貯水タンク tank, 柵 saku, 給水ポンプ pump, 階段室の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6a64");
  const wall = b.mat("#4a4a46");
  const ceil = b.mat("#101014");
  b.room("st", [0, 0, 6.0], 6, 12, 5.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 5.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020208"), { locked: true, interactive: false });
  b.register("hashigo", b.box("hashigo", [0.8, 3.0, 0.15], [-2.2, 1.5, 3.0], b.mat("#5a5048")));
  b.register("tank", b.box("tank", [1.8, 2.4, 1.8], [2.0, 1.2, 5.4], b.mat("#8a9090")));
  b.register("saku", b.box("saku", [4.0, 0.9, 0.1], [0.0, 0.45, 8.4], b.mat("#404848")));
  b.register("pump", b.box("pump", [0.7, 0.6, 0.7], [-2.2, 0.3, 10.0], b.mat("#6a5040")));
  b.sign("st-s", ["屋上", "立入禁止　梯子は　三十段まで"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#101014", fg: "#a8b8d8" });
  b.lamp("st", [0, 4.8, 3.5999999999999996], "#a8b8d8", 0.09, 6, true);
  b.lamp("st", [0, 4.8, 8.399999999999999], "#a8b8d8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("st-hito", [0.0, 0, 10.6], { ...fig, cloth: "#040406", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("st-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
