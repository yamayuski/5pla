import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** オフィスビルの非常階段（x=-1.5〜1.5, z=0〜14）。階数札 floor, 消火栓 hydrant、手すり rail、防火扉 fire、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#404446");
  const wall = b.mat("#808684");
  const ceil = b.mat("#707472");
  b.room("st", [0, 0, 7.0], 3, 14, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#383c40"), { locked: true, interactive: false });
  b.register("floor", b.box("floor-tag", [0.5, 0.3, 0.05], [-1.45, 1.6, 4], b.mat("#e8e8e8")));
  b.register("hydrant", b.box("hydrant", [0.5, 0.8, 0.3], [1.3, 0.8, 6], b.mat("#a02020")));
  b.register("rail", b.box("rail", [0.05, 0.9, 3.0], [-1.3, 0.5, 8], b.mat("#606870")));
  b.register("fire", b.box("fire", [1.0, 2.0, 0.1], [0, 1.0, 13.5], b.mat("#586068")));
  b.sign("fl", ["９　階", "↓ １階"], [0.6, 0.4], [0, 2.2, 12.9], Math.PI, { bg: "#101010", fg: "#60ff80" });
  b.lamp("st", [0, 2.4, 4], "#d0ffd8", 0.2, 6, true);
  b.lamp("st", [0, 2.4, 10], "#c0f0d0", 0.18, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("worker", [1.0, 0, 8], { ...fig, cloth: "#383c48", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("floorx", [0, 0, 13.0], { ...fig, cloth: "#101010", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
