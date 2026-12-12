import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 埠頭の検疫所（x=-3〜3, z=0〜12）。検疫書類 kensa, 体温計測機 taion, 消毒槽 shoudoku, 船舶無線 senmusen, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#506068");
  const wall = b.mat("#687880");
  const ceil = b.mat("#283038");
  b.room("tg", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#06080a"), { locked: true, interactive: false });
  b.register("kensa", b.box("kensa", [0.5, 0.05, 0.4], [-2.5, 0.95, 3], b.mat("#e0e0d0")));
  b.register("taion", b.box("taion", [0.4, 0.6, 0.3], [2.6, 1.2, 4.5], b.mat("#d0d0d8")));
  b.register("shoudoku", b.box("shoudoku", [1.2, 0.3, 0.8], [-2.2, 0.15, 8], b.mat("#60a0c0")));
  b.register("senmusen", b.box("senmusen", [0.6, 0.4, 0.3], [2.6, 1.0, 9], b.mat("#383c40")));
  b.sign("tg-s", ["検疫所", "入港　貨物船　一隻"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#304048", fg: "#d8f4ff" });
  b.lamp("tg", [0, 2.8, 3.5999999999999996], "#c0e8f0", 0.09, 6, true);
  b.lamp("tg", [0, 2.8, 8.399999999999999], "#c0e8f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kensa-kaku", [1.6, 0, 9.8], { ...fig, cloth: "#101820", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kensa-kaku2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
