import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 中学校の理科標本室（x=-2.5〜2.5, z=0〜11）。標本瓶 hyohon, 骨格 kokkaku, 貸出簿 kashidashi, 戸棚 todana, 廊下側の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a8b0a0");
  const wall = b.mat("#808878");
  const ceil = b.mat("#0c100c");
  b.room("hy", [0, 0, 5.5], 5, 11, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000100"), { locked: true, interactive: false });
  b.register("hyohon", b.box("hyohon", [0.6, 0.8, 0.6], [-1.8, 1.1, 2.6], b.mat("#80a090")));
  b.register("kokkaku", b.box("kokkaku", [0.5, 1.7, 0.4], [1.8, 0.85, 4.4], b.mat("#e8e0d0")));
  b.register("kashidashi", b.box("kashidashi", [0.6, 0.1, 0.4], [-1.6, 0.9, 6.4], b.mat("#9a8a6a")));
  b.register("todana", b.box("todana", [1.0, 2.0, 0.5], [1.7, 1.0, 8.6], b.mat("#6a5a4a")));
  b.sign("hy-s", ["標本室", "標本は　元の位置に　返却すること"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#0c100c", fg: "#d8f0d0" });
  b.lamp("hy", [0, 2.8, 3.3], "#d8f0d0", 0.09, 6, true);
  b.lamp("hy", [0, 2.8, 7.699999999999999], "#d8f0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hy-hito", [0.0, 0, 9.4], { ...fig, cloth: "#020402", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hy-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
