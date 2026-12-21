import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 保育園のお昼寝室（x=-3.5〜3.5, z=0〜11）。布団の列 futon, オルガン organ, 連絡帳棚 tana, 窓のカーテン kaaten, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#e0d0b0");
  const wall = b.mat("#f0e0c0");
  const ceil = b.mat("#8a7a5a");
  b.room("hh", [0, 0, 5.5], 7, 11, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060504"), { locked: true, interactive: false });
  b.register("futon", b.box("futon", [2.4, 0.2, 1.8], [-1.5, 0.1, 4], b.mat("#a0c0d0")));
  b.register("organ", b.box("organ", [1.0, 0.9, 0.5], [2.7, 0.45, 3], b.mat("#706050")));
  b.register("tana", b.box("tana", [1.4, 1.4, 0.4], [3.2, 0.7, 7], b.mat("#c0a070")));
  b.register("kaaten", b.box("kaaten", [1.6, 2.0, 0.1], [-1.0, 1.0, 10.5], b.mat("#e0a0a0")));
  b.sign("hh-s", ["お昼寝室", "しーっ　みんな　おひるね　中"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#705838", fg: "#fff0d0" });
  b.lamp("hh", [0, 2.3, 3.3], "#fff0d0", 0.09, 6, true);
  b.lamp("hh", [0, 2.3, 7.699999999999999], "#fff0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hh-hito", [0.0, 0, 9.8], { ...fig, cloth: "#0a0806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hh-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
