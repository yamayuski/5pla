import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 座礁した漁船の船倉と操舵室（x=-3〜3, z=0〜12）。魚箱 sakanabako, 舵輪 dari, 無線機 musen, 船長の日誌 senchou, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3c4048");
  const wall = b.mat("#505860");
  const ceil = b.mat("#1c2024");
  b.room("zg", [0, 0, 6.0], 6, 12, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#04060a"), { locked: true, interactive: false });
  b.register("sakanabako", b.box("sakanabako", [1.2, 0.6, 0.8], [-2.0, 0.3, 3], b.mat("#707880")));
  b.register("dari", b.box("dari", [0.9, 0.9, 0.1], [2.6, 1.3, 4.5], b.mat("#6a5030")));
  b.register("musen", b.box("musen", [0.6, 0.4, 0.3], [-2.4, 1.1, 7.5], b.mat("#303030")));
  b.register("senchou", b.box("senchou", [0.4, 0.05, 0.3], [2.5, 0.95, 9.5], b.mat("#d8d0b0")));
  b.sign("zg-s", ["操舵室", "漁獲　なし　乗組員　三名"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#283038", fg: "#e0f0ff" });
  b.lamp("zg", [0, 2.3, 3.5999999999999996], "#90b0c0", 0.09, 6, true);
  b.lamp("zg", [0, 2.3, 8.399999999999999], "#90b0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("zasho-sendo", [1.6, 0, 9.6], { ...fig, cloth: "#1c2830", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("zasho-sendo2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
