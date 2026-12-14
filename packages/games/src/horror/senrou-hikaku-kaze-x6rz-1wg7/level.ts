import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜行列車の食堂車（x=-3〜3, z=0〜16）。テーブル table, メニュー menu, 窓 mado, 連結扉 renketsu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a3830");
  const wall = b.mat("#5a4638");
  const ceil = b.mat("#1c1410");
  b.room("sr", [0, 0, 8.0], 4, 16, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060402"), { locked: true, interactive: false });
  b.register("table", b.box("table", [1.2, 0.8, 0.8], [-1.0, 0.4, 3.5], b.mat("#c8b8a0")));
  b.register("menu", b.box("menu", [0.3, 0.02, 0.4], [1.4, 0.9, 5.5], b.mat("#e8e0c0")));
  b.register("mado", b.box("mado", [0.05, 0.8, 1.6], [1.95, 1.4, 9], b.mat("#102030")));
  b.register("renketsu", b.box("renketsu", [0.8, 2.0, 0.1], [0.0, 1.0, 14.4], b.mat("#404040")));
  b.sign("sr-s", ["食堂車", "本日のおすすめ　不明"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#2c1c14", fg: "#ffe8d0" });
  b.lamp("sr", [0, 2.4, 4.8], "#ffd8b0", 0.09, 6, true);
  b.lamp("sr", [0, 2.4, 11.2], "#ffd8b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shokudo-hito", [0.9, 0, 11.4], { ...fig, cloth: "#100a08", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shokudo-hito2", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
