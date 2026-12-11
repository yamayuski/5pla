import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 叔父の鉄道模型室（x=-3〜3, z=0〜10）。ジオラマ diorama、制御盤 seigyo5、車両ケース sharyo、遺言メモ memo9、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5c4a38");
  const wall = b.mat("#7c6a54");
  const ceil = b.mat("#443424");
  b.room("tm", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#181008"), { locked: true, interactive: false });
  b.register("diorama", b.box("diorama", [3.0, 0.9, 1.8], [0, 0.45, 5], b.mat("#4a6a38")));
  b.register("seigyo5", b.box("seigyo5", [0.6, 0.2, 0.4], [-2.0, 1.0, 3.5], b.mat("#505050")));
  b.register("sharyo", b.box("sharyo", [1.4, 1.0, 0.4], [2.4, 0.5, 7], b.mat("#80b0c0")));
  b.register("memo9", b.box("memo9", [0.3, 0.04, 0.2], [2.4, 0.95, 3], b.mat("#f0e8d0")));
  b.sign("tm-s", ["模型室", "叔父の部屋　整理中"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#a07030", fg: "#ffffff" });
  b.lamp("tm", [0, 2.4, 3.0], "#f0d8a8", 0.09, 6, true);
  b.lamp("tm", [0, 2.4, 7.0], "#f0d8a8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("oji", [-1.8, 0, 8.6], { ...fig, cloth: "#383838", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("oji2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
