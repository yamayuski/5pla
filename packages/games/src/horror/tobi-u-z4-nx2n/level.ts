import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の川の飛び石（x=-3〜3, z=0〜13）。石の列 ishi, 流木 ryuuboku, 提灯 chouchin, 水面の祠 hokora, 対岸の戻り道 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#303c40");
  const wall = b.mat("#3a4448");
  const ceil = b.mat("#101618");
  b.room("tu", [0, 0, 6.5], 6, 13, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010305"), { locked: true, interactive: false });
  b.register("ishi", b.box("ishi", [0.6, 0.3, 0.6], [-1.0, 0.15, 3], b.mat("#606868")));
  b.register("ryuuboku", b.box("ryuuboku", [1.6, 0.3, 0.4], [2.0, 0.15, 5.5], b.mat("#504030")));
  b.register("chouchin", b.box("chouchin", [0.3, 0.5, 0.3], [-2.2, 1.5, 8], b.mat("#d08040")));
  b.register("hokora", b.box("hokora", [0.6, 0.7, 0.5], [2.0, 0.35, 10], b.mat("#706860")));
  b.sign("tu-s", ["川岸", "飛び石は　数えるな　渡りきるまで　振り返るな"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#202c30", fg: "#d8c090" });
  b.lamp("tu", [0, 2.8, 3.9], "#d0b080", 0.09, 6, true);
  b.lamp("tu", [0, 2.8, 9.1], "#d0b080", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tu-hito", [0.0, 0, 11.6], { ...fig, cloth: "#04080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tu-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
