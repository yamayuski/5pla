import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 祖父の書斎（x=-2.5〜2.5, z=0〜10）。テープレコーダー recorder, 本棚 hondana, 文机 tsukue, 柱の傷 kizu, 襖 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7a58");
  const wall = b.mat("#9a8a68");
  const ceil = b.mat("#503c24");
  b.room("cy", [0, 0, 5.0], 5, 10, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040302"), { locked: true, interactive: false });
  b.register("recorder", b.box("recorder", [0.35, 0.15, 0.25], [0.4, 0.82, 2], b.mat("#2a2a2a")));
  b.register("hondana", b.box("hondana", [0.4, 2.0, 1.6], [-2.2, 1.0, 5], b.mat("#4a3220")));
  b.register("tsukue", b.box("tsukue", [1.2, 0.75, 0.6], [1.5, 0.38, 7], b.mat("#6a4a30")));
  b.register("kizu", b.box("kizu", [0.1, 1.0, 0.1], [2.3, 0.5, 4], b.mat("#7a5a38")));
  b.sign("cy-s", ["書斎", "テープ　再生中　（A面）"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#504030", fg: "#f0e0b8" });
  b.lamp("cy", [0, 2.3, 3.0], "#f0d8a0", 0.09, 6, true);
  b.lamp("cy", [0, 2.3, 7.0], "#f0d8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("cy-hito", [0.0, 0, 8.6], { ...fig, cloth: "#0a0806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("cy-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
