import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 年末の餅つき工場（x=-3〜3, z=0〜12）。餅つき機 mochiki, 計量器 hakari, 打ち粉 uchiko, 出荷台 shukka, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8a80");
  const wall = b.mat("#9a9a90");
  const ceil = b.mat("#403e38");
  b.room("mk", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0a08"), { locked: true, interactive: false });
  b.register("mochiki", b.box("mochiki", [1.2, 1.0, 1.2], [-1.8, 0.5, 3], b.mat("#a0a098")));
  b.register("hakari", b.box("hakari", [0.6, 0.9, 0.5], [2.4, 0.45, 5], b.mat("#808890")));
  b.register("uchiko", b.box("uchiko", [0.7, 0.5, 0.5], [-2.4, 0.25, 7.5], b.mat("#f4f0e8")));
  b.register("shukka", b.box("shukka", [1.2, 0.5, 0.8], [2.3, 0.25, 9.5], b.mat("#c8c0b0")));
  b.sign("mk-s", ["工場", "本日出荷　鏡餅　八百個"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#606058", fg: "#fffff0" });
  b.lamp("mk", [0, 2.8, 3.5999999999999996], "#f8f4e0", 0.09, 6, true);
  b.lamp("mk", [0, 2.8, 8.399999999999999], "#f8f4e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("mochi-hito", [1.6, 0, 9.6], { ...fig, cloth: "#e8e4d8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("mochi-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
