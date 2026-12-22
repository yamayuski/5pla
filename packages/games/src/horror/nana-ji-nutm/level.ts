import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の宿舎の大部屋と廊下（x=-3.5〜3.5, z=0〜12）。二段ベッド bed, 掛け時計 tokei, 懐中電灯棚 tana, 放送スピーカー spk, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a7a6a");
  const wall = b.mat("#4a4a3a");
  const ceil = b.mat("#0c0c0a");
  b.room("nn", [0, 0, 6.0], 7, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010101"), { locked: true, interactive: false });
  b.register("bed", b.box("bed", [1.6, 1.6, 0.9], [-2.6, 0.8, 3.0], b.mat("#4a5a3a")));
  b.register("tokei", b.box("tokei", [0.5, 0.5, 0.1], [0.0, 2.2, 11.8], b.mat("#e0e0d0")));
  b.register("tana", b.box("tana", [1.0, 1.2, 0.4], [2.8, 0.6, 5.6], b.mat("#6a4a2a")));
  b.register("spk", b.box("spk", [0.4, 0.4, 0.3], [-2.8, 2.4, 8.2], b.mat("#303030")));
  b.sign("nn-s", ["宿舎", "消灯　七時　起きている者は　点呼します"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#0c0c0a", fg: "#e8e0c0" });
  b.lamp("nn", [0, 2.5999999999999996, 3.5999999999999996], "#e8e0c0", 0.09, 6, true);
  b.lamp("nn", [0, 2.5999999999999996, 8.399999999999999], "#e8e0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("nn-hito", [0.0, 0, 10.2], { ...fig, cloth: "#040403", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("nn-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
