import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 競馬場のスタンド裏の売り場通路（x=-2〜2, z=0〜12）。払戻窓口 harai, 出走表の掲示 shusso, 自動券売機 baiken, 馬の絵 uma, 関係者出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8070");
  const wall = b.mat("#6a6050");
  const ceil = b.mat("#1e1a14");
  b.room("kb", [0, 0, 6.0], 4, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020201"), { locked: true, interactive: false });
  b.register("harai", b.box("harai", [1.2, 1.0, 0.3], [-1.6, 0.9, 2.4], b.mat("#4a4a40")));
  b.register("shusso", b.box("shusso", [1.0, 0.9, 0.1], [1.9, 1.5, 4.8], b.mat("#e8e0c0")));
  b.register("baiken", b.box("baiken", [0.8, 1.6, 0.6], [-1.5, 0.8, 7.0], b.mat("#2a4a2a")));
  b.register("uma", b.box("uma", [1.2, 0.9, 0.1], [1.9, 1.5, 9.0], b.mat("#a08050")));
  b.sign("kb-s", ["売り場通路", "本日の　全レース　終了しました"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#1e1a14", fg: "#f0e0b8" });
  b.lamp("kb", [0, 2.8, 3.5999999999999996], "#f0e0b8", 0.09, 6, true);
  b.lamp("kb", [0, 2.8, 8.399999999999999], "#f0e0b8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kb-hito", [0.0, 0, 10.2], { ...fig, cloth: "#050403", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kb-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
