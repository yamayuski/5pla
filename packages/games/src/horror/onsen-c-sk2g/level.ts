import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 貸切風呂の脱衣所と露天（x=-2〜2, z=0〜10）。脱衣かご kago, 洗い場 arai, 湯船 yubune, 岩 iwa, 脱衣所の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#9a8a68");
  const wall = b.mat("#6a5a40");
  const ceil = b.mat("#060a0c");
  b.room("on", [0, 0, 5.0], 4, 10, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000204"), { locked: true, interactive: false });
  b.register("kago", b.box("kago", [0.6, 0.3, 0.6], [-1.4, 0.4, 2.0], b.mat("#8a6a40")));
  b.register("arai", b.box("arai", [0.8, 0.4, 0.6], [1.5, 0.2, 4.2], b.mat("#8a9090")));
  b.register("yubune", b.box("yubune", [2.4, 0.3, 1.6], [0.0, 0.15, 6.2], b.mat("#6a8a8a")));
  b.register("iwa", b.box("iwa", [1.0, 1.0, 0.8], [-1.5, 0.5, 8.0], b.mat("#5a5a54")));
  b.sign("on-s", ["露天", "貸切　使用中"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#060a0c", fg: "#d0e8e8" });
  b.lamp("on", [0, 2.8, 3.0], "#d0e8e8", 0.09, 6, true);
  b.lamp("on", [0, 2.8, 7.0], "#d0e8e8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("on-hito", [0.0, 0, 8.6], { ...fig, cloth: "#020405", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("on-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
