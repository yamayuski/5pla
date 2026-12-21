import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の防波堤（x=-3〜3, z=0〜14）。釣り竿 sao、クーラーボックス cooler、防波堤の灯 tou、消波ブロック block、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#303c4a");
  const wall = b.mat("#485868");
  const ceil = b.mat("#1c2430");
  b.room("ty2", [0, 0, 7.0], 6, 14, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#06080c"), { locked: true, interactive: false });
  b.register("sao", b.box("sao", [0.1, 1.8, 0.1], [-2.4, 0.9, 3], b.mat("#403020")));
  b.register("cooler", b.box("cooler", [0.8, 0.5, 0.5], [2.3, 0.25, 4], b.mat("#2060a0")));
  b.register("tou", b.box("tou", [0.2, 2.4, 0.2], [2.6, 1.2, 8], b.mat("#c0c8c8")));
  b.register("block", b.box("block", [1.4, 1.0, 1.4], [-2.2, 0.5, 9.5], b.mat("#788088")));
  b.sign("ty2-s", ["堤防", "釣り人は　転落に注意"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#2060a0", fg: "#ffffff" });
  b.lamp("ty2", [0, 3.1999999999999997, 4.2], "#a8c8e8", 0.09, 6, true);
  b.lamp("ty2", [0, 3.1999999999999997, 9.799999999999999], "#a8c8e8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tsuribito", [-0.4, 0, 11.4], { ...fig, cloth: "#305070", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tsuribito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
