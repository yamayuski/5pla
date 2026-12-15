import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 清掃車の車庫と給油所（x=-3〜3, z=0〜12）。清掃車 sosha, ブラシ burashi, ゴミ箱 gomi, 日報ボード nippo, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a7078");
  const wall = b.mat("#4a5058");
  const ceil = b.mat("#3a3e44");
  b.room("dk", [0, 0, 6.0], 6, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030304"), { locked: true, interactive: false });
  b.register("sosha", b.box("sosha", [1.6, 1.6, 2.6], [0, 0.8, 4], b.mat("#d0a020")));
  b.register("burashi", b.box("burashi", [1.2, 0.3, 0.4], [0, 0.2, 2.4], b.mat("#303030")));
  b.register("gomi", b.box("gomi", [0.7, 0.9, 0.7], [-2.4, 0.45, 7], b.mat("#408060")));
  b.register("nippo", b.box("nippo", [0.9, 0.7, 0.08], [2.8, 1.4, 8], b.mat("#e0e0d0")));
  b.sign("dk-s", ["車庫", "点検済み　出庫可"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#605020", fg: "#fff0c0" });
  b.lamp("dk", [0, 3.1999999999999997, 3.5999999999999996], "#e0f0ff", 0.09, 6, true);
  b.lamp("dk", [0, 3.1999999999999997, 8.399999999999999], "#e0f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("dk-hito", [0.0, 0, 10.4], { ...fig, cloth: "#080a0c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("dk-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
