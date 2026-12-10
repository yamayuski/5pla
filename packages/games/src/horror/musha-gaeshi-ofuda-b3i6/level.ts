import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古い貸家の階段と二階の廊下（x=-1.5〜1.5, z=0〜12）。お札の壁 ofuda、手すり tesuri、踊り場の鏡 kagami2、二階の襖 fusuma2、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a3028");
  const wall = b.mat("#6a5a44");
  const ceil = b.mat("#4a3c2a");
  b.room("of", [0, 0, 6.0], 3, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#201408"), { locked: true, interactive: false });
  b.register("ofuda", b.box("ofuda", [0.05, 1.6, 1.2], [-1.45, 1.4, 4], b.mat("#e8e0a8")));
  b.register("tesuri", b.box("tesuri", [0.1, 0.1, 3.0], [1.4, 1.0, 6], b.mat("#503820")));
  b.register("kagami2", b.box("kagami2", [0.05, 1.0, 0.7], [-1.45, 1.5, 8], b.mat("#a0b0b8")));
  b.register("fusuma2", b.box("fusuma2", [1.2, 2.0, 0.08], [0, 1.0, 11.9], b.mat("#d8d0b0")));
  b.sign("of-s", ["二階は", "ご遠慮ください"], [0.8, 0.4], [0, 2.3, 11.8], Math.PI, { bg: "#181008", fg: "#e8d8a0" });
  b.lamp("of", [0, 2.5, 4], "#ffd0a0", 0.12, 6, true);
  b.lamp("of", [0, 2.5, 9], "#ffc090", 0.1, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("fujin", [-1.0, 0, 9.5], { ...fig, cloth: "#383030", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kaii", [0, 0, 11.2], { ...fig, cloth: "#181010", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
