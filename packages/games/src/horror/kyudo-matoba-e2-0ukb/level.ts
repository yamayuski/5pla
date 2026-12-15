import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 弓道場（x=-3〜3, z=0〜16）。射場 shajo, 的 mato, 矢立て yatate, 神棚 kamidana, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a08860");
  const wall = b.mat("#b09870");
  const ceil = b.mat("#4a3a22");
  b.room("ky", [0, 0, 8.0], 6, 16, 3.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030201"), { locked: true, interactive: false });
  b.register("shajo", b.box("shajo", [2.4, 0.1, 1.0], [0, 0.05, 2.5], b.mat("#907850")));
  b.register("mato", b.box("mato", [0.8, 0.8, 0.05], [0, 1.2, 14], b.mat("#e8e0d0")));
  b.register("yatate", b.box("yatate", [0.4, 0.8, 0.4], [-2.4, 0.4, 6], b.mat("#604828")));
  b.register("kamidana", b.box("kamidana", [0.8, 0.5, 0.4], [2.6, 2.2, 9], b.mat("#c8b078")));
  b.sign("ky-s", ["射場", "矢道　危険　立入禁止"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#503820", fg: "#f8e8b8" });
  b.lamp("ky", [0, 3.3, 4.8], "#f0d8a0", 0.09, 6, true);
  b.lamp("ky", [0, 3.3, 11.2], "#f0d8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ky-hito", [0.0, 0, 13.0], { ...fig, cloth: "#080604", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ky-hito2", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
