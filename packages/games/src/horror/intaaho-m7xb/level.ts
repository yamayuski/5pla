import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の介護施設の廊下（x=-2〜2, z=0〜13）。ナースコール盤 call, 車椅子 kuruma, 詰所 tsume, 手すり tesuri, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c0c8c0");
  const wall = b.mat("#606860");
  const ceil = b.mat("#080a0a");
  b.room("in", [0, 0, 6.5], 4, 13, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010101"), { locked: true, interactive: false });
  b.register("call", b.box("call", [0.6, 0.4, 0.1], [-1.9, 1.6, 3.0], b.mat("#a02020")));
  b.register("kuruma", b.box("kuruma", [0.6, 0.9, 0.9], [1.5, 0.45, 6.0], b.mat("#303840")));
  b.register("tsume", b.box("tsume", [1.2, 1.0, 0.6], [-1.4, 0.5, 9.0], b.mat("#a0a8a0")));
  b.register("tesuri", b.box("tesuri", [0.1, 0.1, 3.0], [1.9, 0.9, 10.5], b.mat("#807060")));
  b.sign("in-s", ["施設", "夜間　お一人で　巡回　しないで　ください"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#080a0a", fg: "#e8fff0" });
  b.lamp("in", [0, 2.3, 3.9], "#e8fff0", 0.09, 6, true);
  b.lamp("in", [0, 2.3, 9.1], "#e8fff0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("in-hito", [0.0, 0, 10.5], { ...fig, cloth: "#050505", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("in-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
