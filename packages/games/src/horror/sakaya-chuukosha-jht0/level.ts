import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 中古車展示場の事務所（x=-2.5〜2.5, z=0〜10）。キーボックス keybox、車両台帳 daicho2、窓 mado13、防犯センサー sensor、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#585c60");
  const wall = b.mat("#7c8084");
  const ceil = b.mat("#44484c");
  b.room("sc", [0, 0, 5.0], 5, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#181a1c"), { locked: true, interactive: false });
  b.register("keybox", b.box("keybox", [0.9, 0.7, 0.15], [-2.4, 1.4, 4], b.mat("#404448")));
  b.register("daicho2", b.box("daicho2", [0.5, 0.05, 0.4], [0.5, 0.9, 3.5], b.mat("#e0d8c0")));
  b.register("mado13", b.box("mado13", [2.4, 1.2, 0.05], [0, 1.5, 9.85], b.mat("#243040")));
  b.register("sensor", b.box("sensor", [0.2, 0.15, 0.1], [2.4, 2.2, 7], b.mat("#c02020")));
  b.sign("sc-s", ["中古車　即日納車", "ローン可"], [0.8, 0.4], [0, 2.2, 9.9], Math.PI, { bg: "#c02020", fg: "#ffffff" });
  b.lamp("sc", [0, 2.4, 3], "#e8e8e0", 0.1, 5, true);
  b.lamp("sc", [0, 2.4, 7], "#e0e0d8", 0.08, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kyakujin", [1.9, 0, 8.6], { ...fig, cloth: "#383838", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kyakujin2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
