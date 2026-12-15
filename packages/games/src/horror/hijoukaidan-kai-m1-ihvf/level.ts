import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 雑居ビル外側の非常階段（x=-2〜2, z=0〜16）。階数表示 kaisu, 手すり tesuri, 消火器 shokaki, 非常ベル hijobell, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#60646a");
  const wall = b.mat("#50545a");
  const ceil = b.mat("#34383e");
  b.room("hk", [0, 0, 8.0], 4, 16, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020203"), { locked: true, interactive: false });
  b.register("kaisu", b.box("kaisu", [0.5, 0.3, 0.05], [1.9, 1.8, 3], b.mat("#c0a020")));
  b.register("tesuri", b.box("tesuri", [0.1, 1.0, 6.0], [-1.9, 0.5, 6], b.mat("#707478")));
  b.register("shokaki", b.box("shokaki", [0.3, 0.5, 0.3], [1.7, 0.25, 9], b.mat("#b02020")));
  b.register("hijobell", b.box("hijobell", [0.3, 0.3, 0.2], [-1.8, 1.6, 12], b.mat("#c02020")));
  b.sign("hk-s", ["踊り場", "7F　（下へ）"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#404850", fg: "#e0e8ff" });
  b.lamp("hk", [0, 2.5999999999999996, 4.8], "#c0d0ff", 0.09, 6, true);
  b.lamp("hk", [0, 2.5999999999999996, 11.2], "#c0d0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hk-hito", [0.0, 0, 14.5], { ...fig, cloth: "#06080c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hk-hito2", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
