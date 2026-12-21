import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 川舟の船首と篝火（x=-2〜2, z=0〜12）。篝火 kagaribi, 鵜籠 ukago, 手縄 tenawa, 魚籠 biku, 舟の出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#605848");
  const wall = b.mat("#382c1c");
  const ceil = b.mat("#04060a");
  b.room("uk", [0, 0, 6.0], 4, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000102"), { locked: true, interactive: false });
  b.register("kagaribi", b.box("kagaribi", [0.5, 1.2, 0.5], [-1.6, 0.6, 2.6], b.mat("#403020")));
  b.register("ukago", b.box("ukago", [0.9, 0.7, 0.9], [1.5, 0.35, 4.6], b.mat("#806040")));
  b.register("tenawa", b.box("tenawa", [0.3, 0.2, 1.4], [-1.5, 0.1, 7.0], b.mat("#a08050")));
  b.register("biku", b.box("biku", [0.6, 0.5, 0.6], [1.5, 0.25, 9.0], b.mat("#705830")));
  b.sign("uk-s", ["船首", "鵜　は　八羽　の　はず　首輪　は　九つ"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#04060a", fg: "#ff9040" });
  b.lamp("uk", [0, 2.5999999999999996, 3.5999999999999996], "#ff9040", 0.09, 6, true);
  b.lamp("uk", [0, 2.5999999999999996, 8.399999999999999], "#ff9040", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("uk-hito", [0.0, 0, 10.4], { ...fig, cloth: "#010100", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("uk-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
