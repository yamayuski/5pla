import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 陶芸教室の工房（x=-3〜3, z=0〜10）。窯 kama9、ろくろ rokuro、乾燥棚 tana9、粘土の袋 nendo、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7c6048");
  const wall = b.mat("#9c8060");
  const ceil = b.mat("#5c4430");
  b.room("dk", [0, 0, 5.0], 6, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#241808"), { locked: true, interactive: false });
  b.register("kama9", b.box("kama9", [1.6, 1.6, 1.4], [-1.8, 0.8, 8.5], b.mat("#403028")));
  b.register("rokuro", b.cylinder("rokuro", 0.4, 0.8, [1.4, 0.4, 4], b.mat("#908070")));
  b.register("tana9", b.box("tana9", [1.6, 1.6, 0.4], [2.7, 0.8, 7], b.mat("#705840")));
  b.register("nendo", b.box("nendo", [0.5, 0.4, 0.3], [-1.0, 0.2, 4.5], b.mat("#a08868")));
  b.sign("dk-s", ["窯焼成中", "扉に触れないこと"], [0.8, 0.4], [0.8, 2.2, 9.9], Math.PI, { bg: "#c04020", fg: "#fff0d8" });
  b.lamp("dk", [0, 2.5, 3], "#f0c890", 0.1, 6, true);
  b.lamp("dk", [0, 2.5, 7], "#e8b078", 0.08, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("seito11", [2.0, 0, 5.4], { ...fig, cloth: "#6c5840", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("seito12", [0, 0, 9.2], { ...fig, cloth: "#201408", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
