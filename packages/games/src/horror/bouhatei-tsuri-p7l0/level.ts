import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 漁港の防波堤（x=-2〜2, z=0〜16）。釣竿 rod、クーラー cooler、消波ブロック block、常夜灯 post、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#303840");
  const wall = b.mat("#586068");
  const ceil = b.mat("#202830");
  b.room("bt", [0, 0, 8.0], 4, 16, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#101820"), { locked: true, interactive: false });
  b.register("rod", b.box("rod", [0.05, 1.6, 0.05], [-1.7, 0.8, 5], b.mat("#403028")));
  b.register("cooler", b.box("cooler", [0.7, 0.5, 0.4], [1.6, 0.25, 8], b.mat("#3060a0")));
  b.register("block", b.box("block", [1.0, 0.8, 1.0], [-1.8, 0.4, 11], b.mat("#505860")));
  b.register("post", b.cylinder("post", 0.15, 3.0, [1.8, 1.5, 13], b.mat("#383838")));
  b.sign("uki", ["ここまで", "あと三メートル"], [0.8, 0.4], [0, 2.2, 15.9], Math.PI, { bg: "#081018", fg: "#a0d8ff" });
  b.lamp("bt", [0, 3.0, 4], "#d8e8ff", 0.22, 8, true);
  b.lamp("bt", [0, 3.0, 11], "#c0d8f0", 0.2, 8, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tsuribito", [1.5, 0, 10], { ...fig, cloth: "#283038", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ama", [0, 0, 15.2], { ...fig, cloth: "#183040", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
