import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 教習所の車庫（x=-3〜3, z=0〜12）。教習車 kuruma, 標識 hyoushiki, 配車表 haisha, 発券機 hakken, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#505460");
  const wall = b.mat("#6a7080");
  const ceil = b.mat("#2a2c34");
  b.room("ky", [0, 0, 6.0], 6, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0a10"), { locked: true, interactive: false });
  b.register("kuruma", b.box("kuruma", [1.8, 1.4, 4.0], [-1.8, 0.7, 5], b.mat("#e8e8e8")));
  b.register("hyoushiki", b.box("hyoushiki", [0.3, 1.8, 0.1], [2.6, 0.9, 3], b.mat("#e0c020")));
  b.register("haisha", b.box("haisha", [0.9, 0.7, 0.1], [2.8, 1.5, 7], b.mat("#d8d0b0")));
  b.register("hakken", b.box("hakken", [0.5, 0.9, 0.4], [2.4, 0.45, 9.5], b.mat("#706860")));
  b.sign("ky-s", ["教習所", "仮免許　検定中"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#d0a020", fg: "#202020" });
  b.lamp("ky", [0, 3.0, 3.5999999999999996], "#e8e8c0", 0.09, 6, true);
  b.lamp("ky", [0, 3.0, 8.399999999999999], "#e8e8c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kyoukan", [1.8, 0, 9.4], { ...fig, cloth: "#303840", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kyoukan2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
