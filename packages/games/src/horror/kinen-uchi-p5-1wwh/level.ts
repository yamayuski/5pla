import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 路面電車の車庫（x=-3〜3, z=0〜14）。車両 sharyo, 行き先表示 yukisaki, 点検ピット pit, 運転台 untendai, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#707068");
  const wall = b.mat("#808078");
  const ceil = b.mat("#383830");
  b.room("kk2", [0, 0, 7.0], 6, 14, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030303"), { locked: true, interactive: false });
  b.register("sharyo", b.box("sharyo", [1.4, 2.6, 5.0], [-2.0, 1.3, 5], b.mat("#587048")));
  b.register("yukisaki", b.box("yukisaki", [0.8, 0.3, 0.1], [-2.0, 2.8, 2.4], b.mat("#101010")));
  b.register("pit", b.box("pit", [1.0, 0.2, 3.0], [2.0, 0.1, 7], b.mat("#202020")));
  b.register("untendai", b.box("untendai", [0.7, 1.0, 0.6], [-2.0, 0.8, 8], b.mat("#404840")));
  b.sign("kk2-s", ["車庫", "点検中　車両の　乗り込み　禁止"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#405040", fg: "#f0ffe0" });
  b.lamp("kk2", [0, 3.8, 4.2], "#e0e0c0", 0.09, 6, true);
  b.lamp("kk2", [0, 3.8, 9.799999999999999], "#e0e0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kk2-hito", [0.0, 0, 12.4], { ...fig, cloth: "#06080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kk2-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
