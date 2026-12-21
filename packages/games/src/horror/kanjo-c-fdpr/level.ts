import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 休園後の遊園地の観覧車ゴンドラ乗り場と階段（x=-2〜2, z=0〜11）。切符売り場 kippu, ゴンドラ模型 gondola, 運転盤 unten, 園内地図 chizu, 非常階段 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a6a9a");
  const wall = b.mat("#4a3e6a");
  const ceil = b.mat("#14102a");
  b.room("kj", [0, 0, 5.5], 4, 11, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020108"), { locked: true, interactive: false });
  b.register("kippu", b.box("kippu", [1.0, 1.2, 0.6], [-1.5, 0.6, 2.4], b.mat("#c07090")));
  b.register("gondola", b.box("gondola", [0.8, 0.8, 0.8], [1.4, 0.4, 4.6], b.mat("#e0a030")));
  b.register("unten", b.box("unten", [0.8, 1.0, 0.5], [-1.5, 0.5, 6.8], b.mat("#305060")));
  b.register("chizu", b.box("chizu", [1.0, 0.7, 0.1], [1.9, 1.5, 8.8], b.mat("#e0e0c0")));
  b.sign("kj-s", ["乗り場", "最終　搭乗　二十時　以降は　運転しません"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#14102a", fg: "#ffd0f0" });
  b.lamp("kj", [0, 2.8, 3.3], "#ffd0f0", 0.09, 6, true);
  b.lamp("kj", [0, 2.8, 7.699999999999999], "#ffd0f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kj-hito", [0.0, 0, 9.4], { ...fig, cloth: "#04030a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kj-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
