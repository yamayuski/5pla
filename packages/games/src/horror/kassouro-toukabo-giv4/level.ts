import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 滑走路脇の保守詰所（x=-3〜3, z=0〜12）。灯火制御盤 toka, 無線機 musen3, 風向吹流し fukinagashi, 点検車 hoshusha, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#384050");
  const wall = b.mat("#505868");
  const ceil = b.mat("#1c2028");
  b.room("ks2", [0, 0, 6.0], 6, 12, 2.9, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.9, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#04060a"), { locked: true, interactive: false });
  b.register("toka", b.box("toka", [1.0, 1.4, 0.4], [-2.5, 0.7, 3.5], b.mat("#304058")));
  b.register("musen3", b.box("musen3", [0.6, 0.5, 0.4], [2.5, 0.95, 4.5], b.mat("#404850")));
  b.register("fukinagashi", b.box("fukinagashi", [0.2, 1.8, 0.2], [-2.7, 0.9, 8], b.mat("#e07020")));
  b.register("hoshusha", b.box("hoshusha", [1.2, 1.0, 2.0], [2.2, 0.5, 8.5], b.mat("#d0b020")));
  b.sign("ks2-s", ["詰所", "滑走路閉鎖　点検作業"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#4060a0", fg: "#ffffff" });
  b.lamp("ks2", [0, 2.6999999999999997, 3.5999999999999996], "#a0c8ff", 0.09, 6, true);
  b.lamp("ks2", [0, 2.6999999999999997, 8.399999999999999], "#a0c8ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hikouki-h", [1.7, 0, 9.6], { ...fig, cloth: "#101820", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hikouki-h2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
