import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 競馬場のスタンド下、払戻窓口（x=-3.5〜3.5, z=0〜13）。窓口 mado、払戻機 haraimodoshi、出走表 shusso、モニター tv、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#484840");
  const wall = b.mat("#807868");
  const ceil = b.mat("#585048");
  b.room("kb", [0, 0, 6.5], 7, 13, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#302c28"), { locked: true, interactive: false });
  b.register("mado", b.box("mado", [1.6, 1.0, 0.4], [-3.2, 1.0, 4], b.mat("#586050")));
  b.register("haraimodoshi", b.box("haraimodoshi", [0.8, 1.6, 0.6], [3.2, 0.8, 6], b.mat("#384048")));
  b.register("shusso", b.box("shusso", [1.2, 0.9, 0.05], [3.45, 1.7, 9], b.mat("#e0d8c0")));
  b.register("tv", b.box("tv", [1.4, 0.9, 0.2], [0, 2.1, 12.8], b.mat("#101418")));
  b.sign("kb-s", ["最終レース", "払戻　受付終了"], [0.8, 0.4], [-3.45, 2.5, 8], Math.PI / 2, { bg: "#103018", fg: "#f0f0c0" });
  b.lamp("kb", [0, 2.8, 4], "#d8e0c8", 0.18, 8, true);
  b.lamp("kb", [0, 2.8, 10], "#d0d8c0", 0.16, 8, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kyakuba", [2.4, 0, 8], { ...fig, cloth: "#383830", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kishu", [0, 0, 12.0], { ...fig, cloth: "#181820", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
