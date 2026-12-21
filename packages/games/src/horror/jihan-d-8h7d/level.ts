import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の住宅街の路地と自販機（x=-2〜2, z=0〜12）。自販機 jihanki, 電柱 denchu, ゴミ箱 gomi, 街灯 gaito, 路地の奥 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a4a50");
  const wall = b.mat("#2a2a30");
  const ceil = b.mat("#0a0a10");
  b.room("jh", [0, 0, 6.0], 4, 12, 3.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 3.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000004"), { locked: true, interactive: false });
  b.register("jihanki", b.box("jihanki", [0.9, 1.8, 0.7], [-1.5, 0.9, 2.4], b.mat("#e0e0e8")));
  b.register("denchu", b.box("denchu", [0.3, 3.4, 0.3], [1.7, 1.7, 4.6], b.mat("#5a5048")));
  b.register("gomi", b.box("gomi", [0.5, 0.9, 0.5], [-1.6, 0.45, 7.0], b.mat("#406050")));
  b.register("gaito", b.box("gaito", [0.2, 3.2, 0.2], [1.7, 1.6, 9.0], b.mat("#303030")));
  b.sign("jh-s", ["路地", "当たり　ガチャ　あと　一回"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#0a0a10", fg: "#a0c0ff" });
  b.lamp("jh", [0, 3.3, 3.5999999999999996], "#a0c0ff", 0.09, 6, true);
  b.lamp("jh", [0, 3.3, 8.399999999999999], "#a0c0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("jh-hito", [0.0, 0, 10.2], { ...fig, cloth: "#030308", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("jh-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
