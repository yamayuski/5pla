import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 防災倉庫（x=-3〜3, z=0〜12）。非常食 hijoushoku, 毛布の山 moufu, 発電機 hatsuden, 点検表 tenken3, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#586458");
  const wall = b.mat("#788478");
  const ceil = b.mat("#2c342c");
  b.room("bs2", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080c08"), { locked: true, interactive: false });
  b.register("hijoushoku", b.box("hijoushoku", [1.4, 1.0, 0.8], [-2.2, 0.5, 3.5], b.mat("#a08050")));
  b.register("moufu", b.box("moufu", [1.0, 0.8, 1.0], [2.3, 0.4, 5], b.mat("#506888")));
  b.register("hatsuden", b.box("hatsuden", [0.8, 0.7, 0.6], [-2.3, 0.35, 8], b.mat("#c04020")));
  b.register("tenken3", b.box("tenken3", [0.9, 0.7, 0.1], [2.9, 1.5, 9], b.mat("#e8e0c8")));
  b.sign("bs2-s", ["防災倉庫", "非常時のみ　開放"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#406040", fg: "#ffffff" });
  b.lamp("bs2", [0, 2.8, 3.5999999999999996], "#e0f0c0", 0.09, 6, true);
  b.lamp("bs2", [0, 2.8, 8.399999999999999], "#e0f0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hinansha", [1.6, 0, 9.8], { ...fig, cloth: "#383830", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hinansha2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
