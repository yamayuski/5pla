import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 植物園の標本室（x=-3〜3, z=0〜11）。標本台帳 daicho、標本棚 hyouhon、霧吹き kirifuki、ガラス戸 garasu4、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#38483a");
  const wall = b.mat("#506850");
  const ceil = b.mat("#28382a");
  b.room("so", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#101810"), { locked: true, interactive: false });
  b.register("daicho", b.box("daicho", [0.5, 0.05, 0.4], [0.5, 0.9, 3.5], b.mat("#e0d8b8")));
  b.register("hyouhon", b.box("hyouhon", [0.6, 2.0, 1.8], [-2.6, 1.0, 6], b.mat("#5a4a30")));
  b.register("kirifuki", b.cylinder("kirifuki", 0.06, 0.25, [2.5, 1.0, 5], b.mat("#80a0a0")));
  b.register("garasu4", b.box("garasu4", [2.0, 1.8, 0.05], [0, 1.0, 10.8], b.mat("#304838")));
  b.sign("so-s", ["標本室", "触れないでください"], [0.8, 0.4], [0, 2.4, 10.9], Math.PI, { bg: "#204020", fg: "#d0f0c0" });
  b.lamp("so", [0, 2.6, 4], "#c8e0b8", 0.1, 6, true);
  b.lamp("so", [0, 2.6, 8], "#c0d8b0", 0.08, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kusa", [2.3, 0, 8.6], { ...fig, cloth: "#203020", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tsuta", [0, 0, 10.0], { ...fig, cloth: "#0c180c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
