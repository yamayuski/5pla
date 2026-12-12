import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 防空壕の坑道（x=-3〜3, z=0〜13）。木のベンチ bench5, 貼り紙 harigami, 水樽 tarui, 救急箱 kyukyu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5648");
  const wall = b.mat("#7a7668");
  const ceil = b.mat("#3a3628");
  b.room("bk", [0, 0, 6.5], 5, 13, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0a06"), { locked: true, interactive: false });
  b.register("bench5", b.box("bench5", [0.4, 0.45, 2.4], [-2.0, 0.22, 4], b.mat("#6a5030")));
  b.register("harigami", b.box("harigami", [0.8, 0.6, 0.1], [2.4, 1.4, 3.5], b.mat("#c8c0a0")));
  b.register("tarui", b.box("tarui", [0.6, 0.8, 0.6], [2.1, 0.4, 8], b.mat("#5a4028")));
  b.register("kyukyu", b.box("kyukyu", [0.4, 0.3, 0.2], [-2.2, 0.9, 9], b.mat("#a03030")));
  b.sign("bk-s", ["防空壕", "史跡　入壕は係員の指示に従う"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#6a5a30", fg: "#ffffff" });
  b.lamp("bk", [0, 2.4, 3.9], "#ffd890", 0.09, 6, true);
  b.lamp("bk", [0, 2.4, 9.1], "#ffd890", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hinansha", [1.4, 0, 10.4], { ...fig, cloth: "#4a4a40", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hinansha2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
