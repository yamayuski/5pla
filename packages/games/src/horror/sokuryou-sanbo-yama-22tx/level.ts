import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山の測量小屋（x=-3〜3, z=0〜12）。望遠鏡 boenkyo, 測量図 sokuzu, 標尺 hyoushaku, 無線 musen, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#586050");
  const wall = b.mat("#687060");
  const ceil = b.mat("#242a20");
  b.room("sb", [0, 0, 6.0], 6, 12, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080a06"), { locked: true, interactive: false });
  b.register("boenkyo", b.box("boenkyo", [0.4, 1.4, 0.4], [-2.2, 0.7, 3.2], b.mat("#404840")));
  b.register("sokuzu", b.box("sokuzu", [0.8, 0.03, 0.6], [2.3, 0.9, 5], b.mat("#e0e0c8")));
  b.register("hyoushaku", b.box("hyoushaku", [0.1, 1.8, 0.1], [-2.8, 0.9, 8], b.mat("#d06030")));
  b.register("musen", b.box("musen", [0.5, 0.3, 0.3], [2.5, 0.9, 9.5], b.mat("#303830")));
  b.sign("sb-s", ["測量小屋", "第七測点　夜間観測"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#344030", fg: "#f0ffe0" });
  b.lamp("sb", [0, 2.4, 3.5999999999999996], "#d8e8c0", 0.09, 6, true);
  b.lamp("sb", [0, 2.4, 8.399999999999999], "#d8e8c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("soku-hito", [1.6, 0, 9.6], { ...fig, cloth: "#10140c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("soku-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
