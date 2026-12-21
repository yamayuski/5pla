import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 工事現場のプレハブ事務所（x=-2〜2, z=0〜10）。監視モニター monita, ホワイトボード board, ヘルメット棚 tana, ストーブ stove, 外への扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8a70");
  const wall = b.mat("#6a6a52");
  const ceil = b.mat("#2a2a20");
  b.room("pf", [0, 0, 5.0], 4, 10, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020201"), { locked: true, interactive: false });
  b.register("monita", b.box("monita", [1.0, 0.6, 0.1], [-1.9, 1.4, 3.0], b.mat("#101810")));
  b.register("board", b.box("board", [1.4, 0.9, 0.1], [1.0, 1.5, 9.8], b.mat("#e8e8e0")));
  b.register("tana", b.box("tana", [0.8, 1.4, 0.4], [-1.6, 0.7, 6.0], b.mat("#505040")));
  b.register("stove", b.box("stove", [0.5, 0.6, 0.5], [1.6, 0.3, 4.5], b.mat("#a04020")));
  b.sign("pf-s", ["事務所", "本日の作業　夜間　無人　施錠厳守"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#2a2a20", fg: "#fff0c0" });
  b.lamp("pf", [0, 2.3, 3.0], "#fff0c0", 0.09, 6, true);
  b.lamp("pf", [0, 2.3, 7.0], "#fff0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("pf-hito", [0.0, 0, 8.6], { ...fig, cloth: "#060603", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("pf-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
