import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 海上の養殖いかだと番小屋（x=-2.5〜2.5, z=0〜13）。生け簀 ikesu, 餌桶 esa, 係留ロープ moyai, 懐中ランタン lantern, 小屋の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#707870");
  const wall = b.mat("#485048");
  const ceil = b.mat("#04080c");
  b.room("ik", [0, 0, 6.5], 5, 13, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000204"), { locked: true, interactive: false });
  b.register("ikesu", b.box("ikesu", [1.8, 0.3, 1.8], [-1.4, 0.15, 3.0], b.mat("#406070")));
  b.register("esa", b.box("esa", [0.7, 0.7, 0.7], [1.8, 0.35, 5.2], b.mat("#a09060")));
  b.register("moyai", b.box("moyai", [0.4, 0.4, 0.4], [-1.9, 0.2, 8.0], b.mat("#806030")));
  b.register("lantern", b.box("lantern", [0.4, 0.6, 0.4], [1.9, 0.3, 9.8], b.mat("#e0c060")));
  b.sign("ik-s", ["番小屋", "夜間　は　網　を　覗き込ま　ない"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#04080c", fg: "#c0e8ff" });
  b.lamp("ik", [0, 2.5999999999999996, 3.9], "#c0e8ff", 0.09, 6, true);
  b.lamp("ik", [0, 2.5999999999999996, 9.1], "#c0e8ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ik-hito", [0.0, 0, 11.4], { ...fig, cloth: "#000204", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ik-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
