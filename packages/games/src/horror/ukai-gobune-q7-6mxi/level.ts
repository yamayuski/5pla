import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 川辺の鵜飼い舟の船着き（x=-2.5〜2.5, z=0〜10）。鵜籠 ukago, 篝火 kagari, 綱 tsuna, 小舟 kobune, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#303840");
  const wall = b.mat("#404850");
  const ceil = b.mat("#181e24");
  b.room("uk", [0, 0, 5.0], 5, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010203"), { locked: true, interactive: false });
  b.register("ukago", b.box("ukago", [0.8, 0.6, 0.6], [-1.6, 0.3, 3], b.mat("#704830")));
  b.register("kagari", b.box("kagari", [0.5, 1.4, 0.5], [1.8, 0.7, 4], b.mat("#503020")));
  b.register("tsuna", b.box("tsuna", [0.1, 0.1, 3.0], [-0.5, 0.2, 6], b.mat("#a08060")));
  b.register("kobune", b.box("kobune", [1.2, 0.4, 2.4], [1.6, 0.2, 8], b.mat("#604020")));
  b.sign("uk-s", ["鵜飼い舟", "鵜飼い　実施中　（鵜の　綱を　放さないこと）"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#202830", fg: "#ffd8a0" });
  b.lamp("uk", [0, 2.5999999999999996, 3.0], "#ffb060", 0.09, 6, true);
  b.lamp("uk", [0, 2.5999999999999996, 7.0], "#ffb060", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("uk-hito", [0.0, 0, 8.6], { ...fig, cloth: "#04060a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("uk-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
