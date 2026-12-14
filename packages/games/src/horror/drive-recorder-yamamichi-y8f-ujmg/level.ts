import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山道の路肩に停めた車内（x=-1.2〜1.2, z=0〜7）。ドラレコ drecorder, ルームミラー mirror, 後部座席 koubu, カーナビ navi, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#383c40");
  const wall = b.mat("#484c50");
  const ceil = b.mat("#181a1c");
  b.room("dr", [0, 0, 3.5], 2.4, 7, 1.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 2.4, 1.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#04040a"), { locked: true, interactive: false });
  b.register("drecorder", b.box("drecorder", [0.2, 0.1, 0.1], [0.3, 1.2, 5.6], b.mat("#101010")));
  b.register("mirror", b.box("mirror", [0.3, 0.1, 0.05], [0.1, 1.3, 5.4], b.mat("#c0c8d0")));
  b.register("koubu", b.box("koubu", [1.8, 0.5, 0.8], [0, 0.25, 2.0], b.mat("#505460")));
  b.register("navi", b.box("navi", [0.4, 0.3, 0.05], [-0.3, 1.0, 5.2], b.mat("#102030")));
  b.sign("dr-s", ["車内", "録画中　●　REC"], [0.9, 0.45], [0, 2.3, 6.9], Math.PI, { bg: "#202428", fg: "#d0e0ff" });
  b.lamp("dr", [0, 1.4000000000000001, 2.1], "#c0d0ff", 0.09, 6, true);
  b.lamp("dr", [0, 1.4000000000000001, 4.8999999999999995], "#c0d0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("dr-hito", [0.0, 0, 1.2], { ...fig, cloth: "#08080c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("dr-hito2", [0, 0, 6.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
