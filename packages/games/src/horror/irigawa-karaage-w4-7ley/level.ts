import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 漁港の堤防（x=-2.5〜2.5, z=0〜16）。釣り竿 tsurizao, クーラーボックス cooler, 常夜灯 jouyatou, 係留ロープ rope, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5058");
  const wall = b.mat("#5a6068");
  const ceil = b.mat("#2a3038");
  b.room("it", [0, 0, 8.0], 5, 16, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010203"), { locked: true, interactive: false });
  b.register("tsurizao", b.box("tsurizao", [0.1, 1.8, 0.1], [-1.5, 0.9, 3.5], b.mat("#303030")));
  b.register("cooler", b.box("cooler", [0.8, 0.5, 0.5], [1.5, 0.25, 6], b.mat("#d0d8e0")));
  b.register("jouyatou", b.box("jouyatou", [0.2, 3.0, 0.2], [-2.3, 1.5, 10], b.mat("#606060")));
  b.register("rope", b.box("rope", [0.4, 0.2, 0.4], [2.2, 0.1, 13], b.mat("#a09070")));
  b.sign("it-s", ["堤防", "夜釣り　自己責任　（足元　注意）"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#283038", fg: "#d0ecff" });
  b.lamp("it", [0, 3.1999999999999997, 4.8], "#e0f0ff", 0.09, 6, true);
  b.lamp("it", [0, 3.1999999999999997, 11.2], "#e0f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("it-hito", [0.0, 0, 14.6], { ...fig, cloth: "#04060a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("it-hito2", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
