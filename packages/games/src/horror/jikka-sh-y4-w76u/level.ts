import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 実家の廊下から仏間まで（x=-2〜2, z=0〜12）。仏壇 butsudan, 座布団 zabuton, 遺影の列 ei, 鴨居の時計 tokei, 玄関 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a09070");
  const wall = b.mat("#b0a080");
  const ceil = b.mat("#443820");
  b.room("jk", [0, 0, 6.0], 4, 12, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020100"), { locked: true, interactive: false });
  b.register("butsudan", b.box("butsudan", [1.2, 1.6, 0.6], [0, 0.8, 11.4], b.mat("#2a1c10")));
  b.register("zabuton", b.box("zabuton", [0.6, 0.1, 0.6], [-1.0, 0.05, 8], b.mat("#703028")));
  b.register("ei", b.box("ei", [1.6, 0.5, 0.1], [1.9, 1.8, 5], b.mat("#202020")));
  b.register("tokei", b.box("tokei", [0.4, 0.4, 0.1], [-1.9, 2.2, 3], b.mat("#c8b890")));
  b.sign("jk-s", ["仏間", "お盆の　お迎えは　人数分で"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#382818", fg: "#f0e0b0" });
  b.lamp("jk", [0, 2.5, 3.5999999999999996], "#f0e0b8", 0.09, 6, true);
  b.lamp("jk", [0, 2.5, 8.399999999999999], "#f0e0b8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("jk-hito", [0.0, 0, 10.2], { ...fig, cloth: "#0a0806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("jk-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
