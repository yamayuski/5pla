import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 河川敷の本部テント（x=-3.5〜3.5, z=0〜12）。忘れ物台帳 daicho、浴衣の箱 yukata、無線機 musen2、迷子札 maigo、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5648");
  const wall = b.mat("#c8c0a8");
  const ceil = b.mat("#d8d0b8");
  b.room("hn", [0, 0, 6.0], 7, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#383028"), { locked: true, interactive: false });
  b.register("daicho", b.box("daicho", [1.0, 0.9, 0.6], [-3.0, 0.45, 3.5], b.mat("#786848")));
  b.register("yukata", b.box("yukata", [0.8, 0.6, 0.6], [3.0, 0.3, 6], b.mat("#485888")));
  b.register("musen2", b.box("musen2", [0.3, 0.4, 0.2], [-3.0, 1.1, 8], b.mat("#202020")));
  b.register("maigo", b.box("maigo", [0.7, 0.9, 0.05], [0, 1.4, 11.9], b.mat("#f0e8c0")));
  b.sign("hb-s", ["大会本部", "忘れ物・迷子"], [0.8, 0.4], [0, 2.5, 11.8], Math.PI, { bg: "#102038", fg: "#ffffff" });
  b.lamp("hn", [0, 2.8, 4], "#f0e8d0", 0.2, 8, true);
  b.lamp("hn", [0, 2.8, 9], "#e8e0c8", 0.18, 8, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yukatako", [2.4, 0, 9], { ...fig, cloth: "#506090", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hanabi", [0, 0, 11.0], { ...fig, cloth: "#181830", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
