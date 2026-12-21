import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 瓦工場の窯場（x=-3〜3, z=0〜12）。登り窯 kama, 鬼瓦の棚 onigawara, 土練り台 tsuchi, 検品票 kenpin, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5448");
  const wall = b.mat("#7a6454");
  const ceil = b.mat("#382c24");
  b.room("kw", [0, 0, 6.0], 6, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0c0806"), { locked: true, interactive: false });
  b.register("kama", b.box("kama", [2.0, 1.6, 2.4], [-1.8, 0.8, 3.5], b.mat("#4a3c34")));
  b.register("onigawara", b.box("onigawara", [0.5, 1.8, 2.4], [2.7, 0.9, 6], b.mat("#505050")));
  b.register("tsuchi", b.box("tsuchi", [1.0, 0.8, 0.8], [-2.3, 0.4, 8], b.mat("#7a6048")));
  b.register("kenpin", b.box("kenpin", [0.4, 0.05, 0.3], [2.4, 0.95, 9.5], b.mat("#e0d8c0")));
  b.sign("kw-s", ["瓦工場", "窯出し　本日分　十二枚"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#604030", fg: "#fff0d8" });
  b.lamp("kw", [0, 3.1999999999999997, 3.5999999999999996], "#ffa060", 0.09, 6, true);
  b.lamp("kw", [0, 3.1999999999999997, 8.399999999999999], "#ffa060", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("oni-hito", [1.6, 0, 10.0], { ...fig, cloth: "#3a2c28", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("oni-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
