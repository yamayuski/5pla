import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 機織り工場（x=-3〜3, z=0〜13）。織機 shokki, 糸巻き itomaki, 反物 tanmono, 検反台 kentan, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#706048");
  const wall = b.mat("#907860");
  const ceil = b.mat("#382c1c");
  b.room("ht", [0, 0, 6.5], 6, 13, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0c0804"), { locked: true, interactive: false });
  b.register("shokki", b.box("shokki", [1.6, 1.6, 1.2], [-1.9, 0.8, 3.5], b.mat("#584830")));
  b.register("itomaki", b.box("itomaki", [0.4, 0.6, 0.4], [2.6, 0.3, 4.5], b.mat("#c04050")));
  b.register("tanmono", b.box("tanmono", [1.2, 0.9, 0.6], [-2.2, 0.45, 8], b.mat("#a89878")));
  b.register("kentan", b.box("kentan", [1.4, 0.9, 0.7], [2.1, 0.45, 9], b.mat("#806848")));
  b.sign("ht-s", ["織物工場", "織機停止　掃除中"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#806040", fg: "#fff8e8" });
  b.lamp("ht", [0, 3.1999999999999997, 3.9], "#ffe0b0", 0.09, 6, true);
  b.lamp("ht", [0, 3.1999999999999997, 9.1], "#ffe0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hataori-h", [1.6, 0, 10.6], { ...fig, cloth: "#403028", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hataori-h2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
