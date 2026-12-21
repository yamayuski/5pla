import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夕暮れの住宅街の路地（x=-3〜3, z=0〜12）。メーターボックス meter, 検針票 kenshin, ブロック塀 hei, 側溝 koumizo, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a4a50");
  const wall = b.mat("#7a6a70");
  const ceil = b.mat("#3a3238");
  b.room("sk", [0, 0, 6.0], 6, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0c0a0c"), { locked: true, interactive: false });
  b.register("meter", b.box("meter", [0.5, 0.3, 0.4], [-2.5, 0.15, 4], b.mat("#6a7a8a")));
  b.register("kenshin", b.box("kenshin", [0.4, 0.05, 0.3], [2.4, 1.0, 3.5], b.mat("#f0e8d0")));
  b.register("hei", b.box("hei", [0.3, 1.4, 3.0], [2.8, 0.7, 7], b.mat("#9a9a98")));
  b.register("koumizo", b.box("koumizo", [0.6, 0.1, 2.0], [-2.2, 0.05, 8], b.mat("#40484a")));
  b.sign("sk-s", ["住宅街", "水道局　検針巡回中"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#2a6a9a", fg: "#ffffff" });
  b.lamp("sk", [0, 3.1999999999999997, 3.5999999999999996], "#ffb888", 0.09, 6, true);
  b.lamp("sk", [0, 3.1999999999999997, 8.399999999999999], "#ffb888", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("onna", [-1.6, 0, 9.6], { ...fig, cloth: "#4a3a3a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("onna2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
