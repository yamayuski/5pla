import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古い将棋会館の対局室（x=-3〜3, z=0〜11）。将棋盤 ban, 対局時計 tokei, 座布団 zabuton, 棋譜 kifu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5438");
  const wall = b.mat("#7a6444");
  const ceil = b.mat("#241c10");
  b.room("sk", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080604"), { locked: true, interactive: false });
  b.register("ban", b.box("ban", [0.9, 0.2, 0.9], [-0.0, 0.3, 3.2], b.mat("#c8a050")));
  b.register("tokei", b.box("tokei", [0.4, 0.15, 0.2], [2.0, 0.9, 4.8], b.mat("#202020")));
  b.register("zabuton", b.box("zabuton", [0.7, 0.1, 0.7], [-2.2, 0.05, 6.5], b.mat("#606890")));
  b.register("kifu", b.box("kifu", [0.4, 0.05, 0.3], [2.4, 0.9, 8.5], b.mat("#f0e8d0")));
  b.sign("sk-s", ["対局室", "第七局　持ち時間　残り五分"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#382c18", fg: "#fff0d0" });
  b.lamp("sk", [0, 2.4, 3.3], "#ffe0a8", 0.09, 6, true);
  b.lamp("sk", [0, 2.4, 7.699999999999999], "#ffe0a8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shogi-hito", [-1.7, 0, 8.6], { ...fig, cloth: "#140e08", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shogi-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
