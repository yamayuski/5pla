import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 屋内ダイビングプール（x=-3〜3, z=0〜13）。ボンベ bombe、レギュレーター regu、水面 mizu2、ウェットスーツ wet、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#2a5a6a");
  const wall = b.mat("#4a7a8a");
  const ceil = b.mat("#183844");
  b.room("ps", [0, 0, 6.5], 6, 13, 3.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#06141a"), { locked: true, interactive: false });
  b.register("bombe", b.box("bombe", [0.3, 0.8, 0.3], [-2.4, 0.4, 3], b.mat("#c0c020")));
  b.register("regu", b.box("regu", [0.3, 0.3, 0.2], [-2.4, 0.9, 3.8], b.mat("#202020")));
  b.register("wet", b.box("wet", [0.6, 1.6, 0.3], [2.6, 0.8, 6], b.mat("#101820")));
  b.register("tank2", b.box("tank2", [0.5, 0.9, 0.5], [2.5, 0.45, 9], b.mat("#808020")));
  b.sign("ps-s", ["ダイビング", "プール　夜間使用禁止"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#2060a0", fg: "#ffffff" });
  b.lamp("ps", [0, 3.5999999999999996, 3.9], "#a0f0ff", 0.09, 6, true);
  b.lamp("ps", [0, 3.5999999999999996, 9.1], "#a0f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("diver", [0.0, 0, 11.0], { ...fig, cloth: "#101820", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("diver2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
