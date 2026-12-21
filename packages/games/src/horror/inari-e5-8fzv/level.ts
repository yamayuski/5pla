import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 稲荷の鳥居参道（x=-2〜2, z=0〜14）。狐像 kitsune, 賽銭箱 saisen, 絵馬掛け ema, 手水 chouzu。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4c3028");
  const wall = b.mat("#382018");
  const ceil = b.mat("#1c1410");
  b.room("in", [0, 0, 7.0], 4, 14, 4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010001"), { locked: true, interactive: false });
  b.register("kitsune", b.box("kitsune", [0.5, 0.9, 0.4], [-1.5, 0.45, 3], b.mat("#c8c0b0")));
  b.register("saisen", b.box("saisen", [0.9, 0.6, 0.5], [0, 0.3, 6], b.mat("#705030")));
  b.register("ema", b.box("ema", [0.1, 1.0, 1.2], [1.95, 1.3, 8], b.mat("#a08050")));
  b.register("chouzu", b.box("chouzu", [0.7, 0.6, 0.7], [-1.4, 0.3, 10.5], b.mat("#808078")));
  b.sign("in-s", ["参道入口", "鳥居は　九十九本　数えてはならない"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#2c1810", fg: "#f0c070" });
  b.lamp("in", [0, 3.8, 4.2], "#e0a050", 0.09, 6, true);
  b.lamp("in", [0, 3.8, 9.799999999999999], "#e0a050", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("in-hito", [0.0, 0, 12.4], { ...fig, cloth: "#080402", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("in-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
