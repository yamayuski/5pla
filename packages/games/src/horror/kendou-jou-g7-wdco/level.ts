import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 学校の剣道場（x=-4〜4, z=0〜13）。防具棚 bougu, 竹刀立て shinai, 神棚 kamidana, 名札板 fuda, 入口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a07848");
  const wall = b.mat("#b08858");
  const ceil = b.mat("#4a3018");
  b.room("kj", [0, 0, 6.5], 8, 13, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020100"), { locked: true, interactive: false });
  b.register("bougu", b.box("bougu", [0.6, 1.6, 2.4], [-3.6, 0.8, 3], b.mat("#304060")));
  b.register("shinai", b.box("shinai", [0.5, 1.2, 0.5], [3.4, 0.6, 5], b.mat("#a08040")));
  b.register("kamidana", b.box("kamidana", [1.0, 0.6, 0.4], [-3.5, 2.4, 8], b.mat("#c0b080")));
  b.register("fuda", b.box("fuda", [1.6, 0.8, 0.1], [3.0, 1.8, 10], b.mat("#e0d8b8")));
  b.sign("kj-s", ["剣道場", "面を　着けずに　立つべからず"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#503820", fg: "#ffeec8" });
  b.lamp("kj", [0, 3.4, 3.9], "#fff0c8", 0.09, 6, true);
  b.lamp("kj", [0, 3.4, 9.1], "#fff0c8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kj-hito", [0.0, 0, 11.6], { ...fig, cloth: "#08080c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kj-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
