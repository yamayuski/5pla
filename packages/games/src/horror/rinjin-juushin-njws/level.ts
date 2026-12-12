import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** マンションのエレベーターホールと廊下（x=-3〜3, z=0〜13）。エレベーター elevator, 階数表示 kaisu, 郵便受け post, 非常階段の扉 hijokai, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8478");
  const wall = b.mat("#a8a498");
  const ceil = b.mat("#686458");
  b.room("rj", [0, 0, 6.5], 4, 13, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#100e0a"), { locked: true, interactive: false });
  b.register("elevator", b.box("elevator", [1.4, 2.2, 0.2], [0, 1.1, 0.8], b.mat("#8a9098")));
  b.register("kaisu", b.box("kaisu", [0.4, 0.2, 0.1], [0.9, 2.3, 0.9], b.mat("#c02020")));
  b.register("post", b.box("post", [1.2, 1.0, 0.3], [-1.7, 0.5, 5], b.mat("#7a7a80")));
  b.register("hijokai", b.box("hijokai", [0.2, 2.0, 0.9], [1.9, 1.0, 9], b.mat("#4a6a4a")));
  b.sign("rj-s", ["廊下", "十三階　ここは存在しない階"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#a02020", fg: "#ffffff" });
  b.lamp("rj", [0, 2.4, 3.9], "#fff0d0", 0.09, 6, true);
  b.lamp("rj", [0, 2.4, 9.1], "#fff0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("rinjin", [0.8, 0, 10.6], { ...fig, cloth: "#2a2a30", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("rinjin2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
