import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 酒蔵の仕込み場（x=-3〜3, z=0〜12）。仕込み桶 oke2, 櫂 kai2, 麹室の扉 kojimuro, 酒樽 taru, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5a40");
  const wall = b.mat("#8a7a58");
  const ceil = b.mat("#4a3c28");
  b.room("sk2", [0, 0, 6.0], 6, 12, 3.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0c0a06"), { locked: true, interactive: false });
  b.register("oke2", b.box("oke2", [1.4, 1.4, 1.4], [-2.0, 0.7, 4], b.mat("#a08050")));
  b.register("kai2", b.box("kai2", [0.1, 2.0, 0.1], [2.6, 1.0, 3.5], b.mat("#c0a070")));
  b.register("kojimuro", b.box("kojimuro", [0.2, 2.0, 1.0], [2.9, 1.0, 7.5], b.mat("#7a6a50")));
  b.register("taru", b.box("taru", [0.9, 0.9, 0.9], [-2.3, 0.45, 8.5], b.mat("#9a7a4a")));
  b.sign("sk2-s", ["酒蔵", "杜氏　仕込み中"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#8a6a20", fg: "#ffffff" });
  b.lamp("sk2", [0, 3.5999999999999996, 3.5999999999999996], "#ffe8b0", 0.09, 6, true);
  b.lamp("sk2", [0, 3.5999999999999996, 8.399999999999999], "#ffe8b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("toji", [1.6, 0, 9.8], { ...fig, cloth: "#d8d0b8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("toji2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
