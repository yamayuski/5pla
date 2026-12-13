import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山の炭焼き小屋（x=-3〜3, z=0〜11）。炭窯 sumigama, 薪 maki, 煙突口 entotsu, 火の番帳 hinoban, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a4038");
  const wall = b.mat("#5a5048");
  const ceil = b.mat("#1e1814");
  b.room("sg", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060403"), { locked: true, interactive: false });
  b.register("sumigama", b.box("sumigama", [1.8, 1.2, 1.4], [-1.6, 0.6, 3], b.mat("#505048")));
  b.register("maki", b.box("maki", [1.0, 0.7, 0.5], [2.4, 0.35, 5], b.mat("#705030")));
  b.register("entotsu", b.box("entotsu", [0.4, 2.0, 0.4], [-2.6, 1.0, 8], b.mat("#605850")));
  b.register("hinoban", b.box("hinoban", [0.4, 0.05, 0.3], [2.4, 0.95, 9], b.mat("#d0c8a8")));
  b.sign("sg-s", ["炭焼き小屋", "窯焚き　三日目"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#382c20", fg: "#ffe0c0" });
  b.lamp("sg", [0, 2.4, 3.3], "#ff9850", 0.09, 6, true);
  b.lamp("sg", [0, 2.4, 7.699999999999999], "#ff9850", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sumi-kage", [1.6, 0, 8.8], { ...fig, cloth: "#080604", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sumi-kage2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
