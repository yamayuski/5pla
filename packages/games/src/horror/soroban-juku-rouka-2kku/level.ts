import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 進学塾の自習室（x=-3〜3, z=0〜10）。席 seki9、ホワイトボード board9、成績貼り出し seiseki、時計 tokei9、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a0a8a0");
  const wall = b.mat("#c8d0c8");
  const ceil = b.mat("#909890");
  b.room("jk", [0, 0, 5.0], 6, 10, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#20281f"), { locked: true, interactive: false });
  b.register("seki9", b.box("seki9", [1.0, 0.75, 0.6], [-1.6, 0.4, 5], b.mat("#c0a880")));
  b.register("board9", b.box("board9", [2.0, 1.0, 0.05], [0.8, 1.6, 9.85], b.mat("#e8f0e8")));
  b.register("seiseki", b.box("seiseki", [1.0, 1.3, 0.05], [-2.95, 1.5, 7.5], b.mat("#f0e8d0")));
  b.register("tokei9", b.box("tokei9", [0.5, 0.5, 0.05], [2.95, 2.0, 4], b.mat("#e0e0e0")));
  b.sign("jk-s", ["自習室", "22:00閉室"], [0.7, 0.35], [-1.6, 2.2, 9.9], Math.PI, { bg: "#304060", fg: "#e0e8ff" });
  b.lamp("jk", [0, 2.5, 3], "#e8f0e8", 0.1, 6, true);
  b.lamp("jk", [0, 2.5, 7], "#dce8dc", 0.08, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("seito9", [1.8, 0, 8.4], { ...fig, cloth: "#303838", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("seito10", [0, 0, 9.2], { ...fig, cloth: "#101414", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
