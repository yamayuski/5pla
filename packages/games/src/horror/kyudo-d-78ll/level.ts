import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 学校の弓道場と矢道（x=-2.5〜2.5, z=0〜14）。射場 isha, 矢立 yatate, 的 mato, 神棚 kamidana, 道場の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a09878");
  const wall = b.mat("#685830");
  const ceil = b.mat("#06080a");
  b.room("ky", [0, 0, 7.0], 5, 14, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000100"), { locked: true, interactive: false });
  b.register("isha", b.box("isha", [2.0, 0.2, 1.2], [-1.6, 0.1, 2.4], b.mat("#8a7048")));
  b.register("yatate", b.box("yatate", [0.4, 0.8, 0.4], [1.8, 0.4, 4.6], b.mat("#604020")));
  b.register("mato", b.box("mato", [1.2, 1.2, 0.1], [0.0, 1.0, 12.4], b.mat("#f0f0e0")));
  b.register("kamidana", b.box("kamidana", [1.0, 0.6, 0.4], [-2.2, 2.0, 7.0], b.mat("#a08050")));
  b.sign("ky-s", ["射場", "静粛　に　射場　に　入る　な"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#06080a", fg: "#e8f0d0" });
  b.lamp("ky", [0, 3.0, 4.2], "#e8f0d0", 0.09, 6, true);
  b.lamp("ky", [0, 3.0, 9.799999999999999], "#e8f0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ky-hito", [0.0, 0, 11.6], { ...fig, cloth: "#010200", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ky-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
