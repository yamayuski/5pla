import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 住宅街の路地（x=-3〜3, z=0〜13）。回覧板 kairan, 表札 hyousatsu, 郵便箱 yuubin, 門灯 montou, 出口 exit-door（最後の家の門）。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5260");
  const wall = b.mat("#687080");
  const ceil = b.mat("#20242c");
  b.room("kg2", [0, 0, 6.5], 6, 13, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080a10"), { locked: true, interactive: false });
  b.register("kairan", b.box("kairan", [0.4, 0.05, 0.3], [-2.5, 0.95, 3], b.mat("#608050")));
  b.register("hyousatsu", b.box("hyousatsu", [0.3, 0.2, 0.05], [2.8, 1.5, 5], b.mat("#e0d8b0")));
  b.register("yuubin", b.box("yuubin", [0.4, 0.5, 0.3], [-2.7, 1.1, 8], b.mat("#c04040")));
  b.register("montou", b.box("montou", [0.2, 2.4, 0.2], [2.7, 1.2, 9.5], b.mat("#605848")));
  b.sign("kg2-s", ["路地", "回覧板　次は　十三番地"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#4a6080", fg: "#f0f8ff" });
  b.lamp("kg2", [0, 3.4, 3.9], "#ffe8a8", 0.09, 6, true);
  b.lamp("kg2", [0, 3.4, 9.1], "#ffe8a8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("rinjin", [1.5, 0, 10.4], { ...fig, cloth: "#383838", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("rinjin2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
