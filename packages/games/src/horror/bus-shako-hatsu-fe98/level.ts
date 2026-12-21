import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** バス営業所の車庫（x=-3〜3, z=0〜12）。バス bus1、運賃箱 unchin、時刻表 jikoku、点呼台 tenko、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#585c60");
  const wall = b.mat("#78808a");
  const ceil = b.mat("#383c40");
  b.room("bs", [0, 0, 6.0], 6, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#101214"), { locked: true, interactive: false });
  b.register("bus1", b.box("bus1", [1.8, 1.8, 5.0], [2.0, 0.9, 5], b.mat("#3a7a4a")));
  b.register("unchin", b.box("unchin", [0.4, 0.8, 0.4], [-2.4, 0.4, 3], b.mat("#808890")));
  b.register("jikoku", b.box("jikoku", [0.8, 1.0, 0.1], [-2.8, 1.4, 6.5], b.mat("#e8e8d8")));
  b.register("tenko", b.box("tenko", [0.6, 0.9, 0.5], [-2.3, 0.45, 9], b.mat("#a09070")));
  b.sign("bs-s", ["営業所", "最終便　入庫済"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#306040", fg: "#ffffff" });
  b.lamp("bs", [0, 3.1999999999999997, 3.5999999999999996], "#d8e8c0", 0.09, 6, true);
  b.lamp("bs", [0, 3.1999999999999997, 8.399999999999999], "#d8e8c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("untenshu3", [1.4, 0, 9.8], { ...fig, cloth: "#303c50", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("untenshu4", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
