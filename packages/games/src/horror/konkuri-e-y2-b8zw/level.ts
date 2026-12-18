import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 建設現場の地下型枠エリア（x=-3〜3, z=0〜12）。型枠の壁 katawaku, 配筋 haikin, 工程表 kouteihyou, 投光器 toukouki, 搬出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#808078");
  const wall = b.mat("#909088");
  const ceil = b.mat("#3c3c34");
  b.room("ke", [0, 0, 6.0], 6, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020201"), { locked: true, interactive: false });
  b.register("katawaku", b.box("katawaku", [0.2, 2.4, 2.4], [-2.8, 1.2, 3.5], b.mat("#a08850")));
  b.register("haikin", b.box("haikin", [1.6, 1.0, 0.2], [1.8, 0.5, 5], b.mat("#605040")));
  b.register("kouteihyou", b.box("kouteihyou", [1.0, 0.7, 0.1], [-2.8, 1.6, 8], b.mat("#e0e0d0")));
  b.register("toukouki", b.box("toukouki", [0.5, 1.2, 0.5], [2.2, 0.6, 9.5], b.mat("#c0b080")));
  b.sign("ke-s", ["型枠エリア", "打設前　型枠内への立入禁止"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#383830", fg: "#fff0c0" });
  b.lamp("ke", [0, 3.1999999999999997, 3.5999999999999996], "#fff0c0", 0.09, 6, true);
  b.lamp("ke", [0, 3.1999999999999997, 8.399999999999999], "#fff0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ke-hito", [0.0, 0, 10.6], { ...fig, cloth: "#0a0a08", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ke-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
