import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 保線詰所（x=-3〜3, z=0〜12）。ツルハシ tsuruhashi, 信号炎管 hikan, 作業日報 nippou, 無線 musen, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4c504c");
  const wall = b.mat("#5c605c");
  const ceil = b.mat("#1e221e");
  b.room("th", [0, 0, 6.0], 6, 12, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060806"), { locked: true, interactive: false });
  b.register("tsuruhashi", b.box("tsuruhashi", [0.1, 1.0, 0.3], [-2.8, 0.5, 3], b.mat("#707068")));
  b.register("hikan", b.box("hikan", [0.2, 0.3, 0.2], [2.6, 0.9, 5], b.mat("#d03020")));
  b.register("nippou", b.box("nippou", [0.4, 0.05, 0.3], [-2.4, 0.9, 7.5], b.mat("#d8d0b8")));
  b.register("musen", b.box("musen", [0.5, 0.3, 0.3], [2.5, 0.9, 9.5], b.mat("#303830")));
  b.sign("th-s", ["詰所", "線路保守　終電後　作業"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#303830", fg: "#f0ffe8" });
  b.lamp("th", [0, 2.4, 3.5999999999999996], "#f0f0c0", 0.09, 6, true);
  b.lamp("th", [0, 2.4, 8.399999999999999], "#f0f0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tetsu-hito", [1.6, 0, 9.4], { ...fig, cloth: "#0c100c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tetsu-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
