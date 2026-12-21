import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 大学理学部の標本室（x=-3〜3, z=0〜13）。化石の棚 kaseki, 顕微鏡 microscope, 岩石標本 ganseki, 説明札 setsumei, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5448");
  const wall = b.mat("#6a6458");
  const ceil = b.mat("#221e14");
  b.room("hm", [0, 0, 6.5], 6, 13, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060604"), { locked: true, interactive: false });
  b.register("kaseki", b.box("kaseki", [1.6, 1.6, 0.5], [-1.8, 0.8, 3.5], b.mat("#807868")));
  b.register("microscope", b.box("microscope", [0.3, 0.5, 0.3], [2.5, 1.0, 5.5], b.mat("#303030")));
  b.register("ganseki", b.box("ganseki", [0.7, 0.4, 0.5], [-2.3, 0.2, 9.5], b.mat("#908880")));
  b.register("setsumei", b.box("setsumei", [0.4, 0.3, 0.04], [2.9, 1.4, 11], b.mat("#e8e0c8")));
  b.sign("hm-s", ["標本室", "収蔵標本　二千点"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#32301c", fg: "#f8f0d0" });
  b.lamp("hm", [0, 2.8, 3.9], "#f0e8c8", 0.09, 6, true);
  b.lamp("hm", [0, 2.8, 9.1], "#f0e8c8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kaseki-hito", [1.7, 0, 10.8], { ...fig, cloth: "#14100c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kaseki-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
