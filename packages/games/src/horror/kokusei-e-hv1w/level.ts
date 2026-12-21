import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 団地の廊下と一室（x=-2〜2, z=0〜13）。調査票の鞄 kaban, 郵便受け post, 表札 hyosatsu, 玄関ドア door1, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a7a68");
  const wall = b.mat("#686858");
  const ceil = b.mat("#303028");
  b.room("kk", [0, 0, 6.5], 4, 13, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020201"), { locked: true, interactive: false });
  b.register("kaban", b.box("kaban", [0.5, 0.4, 0.2], [-1.5, 0.8, 2.5], b.mat("#505858")));
  b.register("post", b.box("post", [0.5, 0.6, 0.2], [1.7, 1.2, 5], b.mat("#808890")));
  b.register("hyosatsu", b.box("hyosatsu", [0.4, 0.2, 0.1], [-1.7, 1.5, 8], b.mat("#d0c8b0")));
  b.register("door1", b.box("door1", [1.0, 2.0, 0.1], [1.4, 1.0, 10], b.mat("#4a5848")));
  b.sign("kk-s", ["団地", "世帯数　不明　調査中"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#303028", fg: "#f0f0c0" });
  b.lamp("kk", [0, 2.5999999999999996, 3.9], "#f0f0c0", 0.09, 6, true);
  b.lamp("kk", [0, 2.5999999999999996, 9.1], "#f0f0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kk-hito", [0.0, 0, 11.4], { ...fig, cloth: "#080808", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kk-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
