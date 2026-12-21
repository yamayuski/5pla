import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 立体駐車場の管理室（x=-2.5〜2.5, z=0〜10）。満空表示 manku, 防犯モニター monitor3, 精算機 seisan, 料金表 ryokin, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#585858");
  const wall = b.mat("#7c7c78");
  const ceil = b.mat("#484844");
  b.room("cs", [0, 0, 5.0], 5, 10, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#202020"), { locked: true, interactive: false });
  b.register("manku", b.box("manku", [0.9, 0.4, 0.1], [0, 2.0, 9.85], b.mat("#c02010")));
  b.register("monitor3", b.box("monitor3", [0.8, 0.6, 0.1], [-2.4, 1.4, 4], b.mat("#102010")));
  b.register("seisan", b.box("seisan", [0.5, 1.2, 0.5], [2.0, 0.6, 6], b.mat("#405868")));
  b.register("ryokin", b.box("ryokin", [0.7, 0.5, 0.05], [2.45, 1.5, 8], b.mat("#e0e0d0")));
  b.sign("cs-s", ["出庫は　お早めに", "3F　満車"], [0.8, 0.4], [0, 2.2, 9.9], Math.PI, { bg: "#1040a0", fg: "#ffffff" });
  b.lamp("cs", [0, 2.3, 3], "#e0f0e0", 0.12, 5, true);
  b.lamp("cs", [0, 2.3, 7], "#d8e8d8", 0.1, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("unten", [1.8, 0, 8], { ...fig, cloth: "#383838", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kyaku3", [0, 0, 9.2], { ...fig, cloth: "#101010", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
