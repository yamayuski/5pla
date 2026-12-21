import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 深夜の交差点の角、バス待合の屋根の下（x=-3〜3, z=0〜12）。押しボタン oshi, 歩行者信号 shingou2, ガードパイプ pipe2, 路面の白線 senro, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#404048");
  const wall = b.mat("#585862");
  const ceil = b.mat("#1c1c24");
  b.room("od", [0, 0, 6.0], 6, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040408"), { locked: true, interactive: false });
  b.register("oshi", b.box("oshi", [0.2, 0.3, 0.2], [-2.6, 1.1, 3], b.mat("#e0c030")));
  b.register("shingou2", b.box("shingou2", [0.5, 0.9, 0.3], [2.6, 2.0, 5], b.mat("#202020")));
  b.register("pipe2", b.box("pipe2", [0.1, 0.8, 2.0], [-2.8, 0.4, 7], b.mat("#a0a0a0")));
  b.register("senro", b.box("senro", [2.0, 0.02, 0.6], [0.0, 0.02, 9.5], b.mat("#e8e8e8")));
  b.sign("od-s", ["待合所", "信号待ち　赤　横断禁止"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#303038", fg: "#e0f0ff" });
  b.lamp("od", [0, 2.5999999999999996, 3.5999999999999996], "#90c0ff", 0.09, 6, true);
  b.lamp("od", [0, 2.5999999999999996, 8.399999999999999], "#90c0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ood-hito", [-1.6, 0, 9.6], { ...fig, cloth: "#101018", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ood-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
