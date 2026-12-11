import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** スパ施設のサウナ室（x=-3〜3, z=0〜10）。砂時計 sunadokei、ストーブ stoveS、段の腰掛け koshikake、温度計 ondo、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a5a30");
  const wall = b.mat("#a87a48");
  const ceil = b.mat("#4a2c14");
  b.room("sa", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#180c04"), { locked: true, interactive: false });
  b.register("sunadokei", b.box("sunadokei", [0.2, 0.3, 0.2], [-2.6, 1.4, 3], b.mat("#e0d0a0")));
  b.register("stoveS", b.box("stoveS", [1.0, 0.9, 1.0], [2.0, 0.45, 4], b.mat("#404040")));
  b.register("koshikake", b.box("koshikake", [1.4, 0.5, 2.0], [-2.2, 0.25, 6.5], b.mat("#b08040")));
  b.register("ondo", b.box("ondo", [0.3, 0.5, 0.05], [2.9, 1.6, 8], b.mat("#e0d8b0")));
  b.sign("sa-s", ["サウナ", "一回　十二分"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#c06020", fg: "#ffffff" });
  b.lamp("sa", [0, 2.4, 3.0], "#ffb860", 0.09, 6, true);
  b.lamp("sa", [0, 2.4, 7.0], "#ffb860", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("otoko", [-1.4, 0, 7.8], { ...fig, cloth: "#c09070", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("otoko2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
