import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山間の観光トロッコ車庫（x=-3〜3, z=0〜12）。客車 kyakusha, 運転席 untenseki, 切符箱 kippu, 時刻表 jikoku, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5a50");
  const wall = b.mat("#6a6a60");
  const ceil = b.mat("#242420");
  b.room("kt", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060606"), { locked: true, interactive: false });
  b.register("kyakusha", b.box("kyakusha", [1.4, 1.2, 2.4], [-1.6, 0.6, 4], b.mat("#406848")));
  b.register("untenseki", b.box("untenseki", [0.5, 0.6, 0.5], [2.4, 0.3, 5.2], b.mat("#704838")));
  b.register("kippu", b.box("kippu", [0.5, 0.4, 0.3], [-2.5, 0.9, 8], b.mat("#a08050")));
  b.register("jikoku", b.box("jikoku", [0.6, 0.8, 0.05], [2.9, 1.6, 9.5], b.mat("#e0e0d0")));
  b.sign("kt-s", ["車庫", "最終便　点検済"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#303a30", fg: "#f0fff0" });
  b.lamp("kt", [0, 2.8, 3.5999999999999996], "#d8e0d0", 0.09, 6, true);
  b.lamp("kt", [0, 2.8, 8.399999999999999], "#d8e0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("torokko-hito", [1.8, 0, 9.4], { ...fig, cloth: "#101410", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("torokko-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
