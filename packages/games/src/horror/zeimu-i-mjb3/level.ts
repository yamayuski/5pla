import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 税務署地下の保管庫（x=-3〜3, z=0〜12）。書庫の棚 tana, 閲覧台 etsuran, 段ボール dan, 照会用端末 tanmatsu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#686a68");
  const wall = b.mat("#585a58");
  const ceil = b.mat("#2a2c2a");
  b.room("zm", [0, 0, 6.0], 6, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010101"), { locked: true, interactive: false });
  b.register("tana", b.box("tana", [0.5, 2.0, 2.4], [-2.6, 1.0, 4], b.mat("#808480")));
  b.register("etsuran", b.box("etsuran", [1.4, 0.8, 0.8], [1.6, 0.4, 3], b.mat("#6a604a")));
  b.register("dan", b.box("dan", [0.8, 0.6, 0.6], [2.2, 0.3, 7], b.mat("#b09868")));
  b.register("tanmatsu", b.box("tanmatsu", [0.5, 0.4, 0.4], [-1.8, 1.0, 9], b.mat("#303838")));
  b.sign("zm-s", ["保管庫", "保存期間　満了　廃棄は　本人確認の上"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#2a2c2a", fg: "#d8e8e0" });
  b.lamp("zm", [0, 2.5999999999999996, 3.5999999999999996], "#d8e8e0", 0.09, 6, true);
  b.lamp("zm", [0, 2.5999999999999996, 8.399999999999999], "#d8e8e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("zm-hito", [0.0, 0, 10.6], { ...fig, cloth: "#060808", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("zm-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
