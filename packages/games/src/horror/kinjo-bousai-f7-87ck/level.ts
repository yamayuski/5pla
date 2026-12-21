import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 田んぼ脇の公民館前広場（x=-3.5〜3.5, z=0〜16）。無線スピーカー supika, 掲示板 keiji, 自販機 jihanki, ベンチ bench, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5a58");
  const wall = b.mat("#c8a078");
  const ceil = b.mat("#4a4038");
  b.room("kb", [0, 0, 8.0], 7, 16, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030302"), { locked: true, interactive: false });
  b.register("supika", b.box("supika", [0.4, 0.4, 0.4], [-3.0, 3.0, 4], b.mat("#c0c0b8")));
  b.register("keiji", b.box("keiji", [1.0, 1.4, 0.1], [2.8, 1.5, 6], b.mat("#6a5a3a")));
  b.register("jihanki", b.box("jihanki", [0.8, 1.8, 0.7], [-3.0, 0.9, 9], b.mat("#c04030")));
  b.register("bench", b.box("bench", [1.4, 0.5, 0.5], [2.4, 0.25, 12], b.mat("#7a5a3a")));
  b.sign("kb-s", ["広場", "迷子のお知らせは　放送で　お伝えします"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#604030", fg: "#ffe8c8" });
  b.lamp("kb", [0, 3.8, 4.8], "#ffc890", 0.09, 6, true);
  b.lamp("kb", [0, 3.8, 11.2], "#ffc890", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kb-hito", [0.0, 0, 14.4], { ...fig, cloth: "#0a0806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kb-hito2", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
