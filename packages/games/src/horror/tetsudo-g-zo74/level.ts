import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 地下の模型部屋（x=-3〜3, z=0〜12）。ジオラマ diorama, 制御盤 seigyo, 工具棚 kogu, 車両ケース case, 階段の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6058");
  const wall = b.mat("#504840");
  const ceil = b.mat("#201a16");
  b.room("tt", [0, 0, 6.0], 6, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("diorama", b.box("diorama", [2.4, 0.8, 1.6], [-1.0, 0.4, 5], b.mat("#4a6a3a")));
  b.register("seigyo", b.box("seigyo", [0.8, 0.5, 0.5], [2.4, 0.9, 3], b.mat("#303030")));
  b.register("kogu", b.box("kogu", [0.4, 1.6, 1.4], [2.7, 0.8, 8], b.mat("#8a6a40")));
  b.register("case", b.box("case", [1.0, 0.4, 0.5], [-2.2, 0.2, 9.5], b.mat("#a0a8b0")));
  b.sign("tt-s", ["模型部屋", "電車は　止めるな　人形は　数えるな"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#201a16", fg: "#e8d8b8" });
  b.lamp("tt", [0, 2.5999999999999996, 3.5999999999999996], "#e8d8b8", 0.09, 6, true);
  b.lamp("tt", [0, 2.5999999999999996, 8.399999999999999], "#e8d8b8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tt-hito", [0.0, 0, 10.6], { ...fig, cloth: "#0a0806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tt-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
