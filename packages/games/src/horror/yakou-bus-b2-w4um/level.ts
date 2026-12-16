import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜行バスの車内（x=-1.2〜1.2, z=0〜10）。座席 zaseki, 網棚の荷物 nimotsu, 運賃表示器 hyouji, 運転席の仕切り shikiri, 非常口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#303844");
  const wall = b.mat("#404a58");
  const ceil = b.mat("#14161c");
  b.room("yb", [0, 0, 5.0], 2.6, 10, 2.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 2.6, 2.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010102"), { locked: true, interactive: false });
  b.register("zaseki", b.box("zaseki", [0.5, 1.0, 0.5], [-0.8, 0.5, 3.0], b.mat("#304060")));
  b.register("nimotsu", b.box("nimotsu", [0.5, 0.4, 0.6], [0.9, 1.7, 5.0], b.mat("#604030")));
  b.register("hyouji", b.box("hyouji", [0.5, 0.2, 0.05], [0.0, 1.9, 6.8], b.mat("#c04020")));
  b.register("shikiri", b.box("shikiri", [1.0, 1.6, 0.1], [0.0, 0.8, 8.0], b.mat("#202020")));
  b.sign("yb-s", ["夜行バス", "到着予定　まもなく　（あと　９９分）"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#a03020", fg: "#fff0e0" });
  b.lamp("yb", [0, 2.0, 3.0], "#a0b0d0", 0.09, 6, true);
  b.lamp("yb", [0, 2.0, 7.0], "#a0b0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yb-hito", [0.0, 0, 8.8], { ...fig, cloth: "#04040a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yb-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
