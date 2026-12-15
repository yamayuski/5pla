import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 市立図書館の閲覧室（x=-3.5〜3.5, z=0〜15）。検索端末 tanmatsu, 返却ポスト henkyaku, 書架 shoka, 閲覧机 etsuran, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7a60");
  const wall = b.mat("#a89878");
  const ceil = b.mat("#4a3e2c");
  b.room("tk", [0, 0, 7.5], 7, 15, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030302"), { locked: true, interactive: false });
  b.register("tanmatsu", b.box("tanmatsu", [0.6, 1.1, 0.5], [-2.4, 0.55, 3], b.mat("#304048")));
  b.register("henkyaku", b.box("henkyaku", [0.6, 0.9, 0.5], [0, 0.45, 1.0], b.mat("#506850")));
  b.register("shoka", b.box("shoka", [2.4, 2.2, 0.5], [0, 1.1, 7], b.mat("#5a4028")));
  b.register("etsuran", b.box("etsuran", [1.6, 0.75, 0.9], [2.4, 0.38, 11], b.mat("#7a5a38")));
  b.sign("tk-s", ["閲覧室", "本日の閉館は　午後五時です"], [0.9, 0.45], [0, 2.3, 14.9], Math.PI, { bg: "#503c28", fg: "#fff0d0" });
  b.lamp("tk", [0, 3.1999999999999997, 4.5], "#ffe8b0", 0.09, 6, true);
  b.lamp("tk", [0, 3.1999999999999997, 10.5], "#ffe8b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tk-hito", [0.0, 0, 13.4], { ...fig, cloth: "#0a0806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tk-hito2", [0, 0, 14.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
