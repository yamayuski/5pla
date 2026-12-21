import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 連絡船の待合所（x=-3〜3, z=0〜12）。券売機 kenbai, 運賃表 unchin, 改札 kaisatsu, 時計 tokei, 桟橋への扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#707868");
  const wall = b.mat("#808878");
  const ceil = b.mat("#30342c");
  b.room("ts", [0, 0, 6.0], 6, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010201"), { locked: true, interactive: false });
  b.register("kenbai", b.box("kenbai", [0.8, 1.8, 0.6], [-2.4, 0.9, 3], b.mat("#506078")));
  b.register("unchin", b.box("unchin", [1.2, 0.8, 0.1], [2.9, 1.6, 5], b.mat("#d8d0b0")));
  b.register("kaisatsu", b.box("kaisatsu", [1.6, 1.0, 0.3], [0, 0.5, 7.5], b.mat("#605848")));
  b.register("tokei", b.box("tokei", [0.4, 0.4, 0.1], [-2.9, 2.3, 9], b.mat("#c0b890")));
  b.sign("ts-s", ["待合所", "最終便の切符は　受け取るな"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#283030", fg: "#e0e8c8" });
  b.lamp("ts", [0, 3.0, 3.5999999999999996], "#e0e0b0", 0.09, 6, true);
  b.lamp("ts", [0, 3.0, 8.399999999999999], "#e0e0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ts-hito", [0.0, 0, 10.4], { ...fig, cloth: "#080a08", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ts-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
