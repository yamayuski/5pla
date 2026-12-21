import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 河川敷のドローン練習場と管理小屋（x=-2.5〜2.5, z=0〜11）。操縦機 soju, モニター monitor, 機体 kitai, 充電台 juden, 管理小屋の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#808890");
  const wall = b.mat("#606870");
  const ceil = b.mat("#080a0e");
  b.room("dr", [0, 0, 5.5], 5, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000104"), { locked: true, interactive: false });
  b.register("soju", b.box("soju", [0.8, 0.1, 0.4], [-1.6, 0.95, 2.4], b.mat("#303038")));
  b.register("monitor", b.box("monitor", [1.2, 0.8, 0.1], [-1.6, 1.5, 2.0], b.mat("#101820")));
  b.register("kitai", b.box("kitai", [0.6, 0.2, 0.6], [1.6, 0.1, 5.4], b.mat("#a0a0a8")));
  b.register("juden", b.box("juden", [1.4, 1.0, 0.5], [-2.0, 0.5, 8.4], b.mat("#505860")));
  b.sign("dr-s", ["管理小屋", "夜間　飛行　禁止　機体　は　格納　のこと"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#080a0e", fg: "#d0e0ff" });
  b.lamp("dr", [0, 2.5999999999999996, 3.3], "#d0e0ff", 0.09, 6, true);
  b.lamp("dr", [0, 2.5999999999999996, 7.699999999999999], "#d0e0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("dr-hito", [0.0, 0, 9.4], { ...fig, cloth: "#010204", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("dr-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
