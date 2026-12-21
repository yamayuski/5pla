import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 谷の吊り橋（x=-1.5〜1.5, z=0〜26）。入口看板 kanban, ロープ rope, 欄干の札 fuda, 石の祠 hokora, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a929a");
  const wall = b.mat("#aab0b8");
  const ceil = b.mat("#4a4a46");
  b.room("tk", [0, 0, 13.0], 3, 26, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050607"), { locked: true, interactive: false });
  b.register("kanban", b.box("kanban", [0.9, 0.6, 0.1], [-1.2, 1.2, 2], b.mat("#6a5a3a")));
  b.register("rope", b.box("rope", [0.1, 0.1, 3.0], [-1.3, 1.0, 8], b.mat("#a08050")));
  b.register("fuda", b.box("fuda", [0.4, 0.5, 0.05], [1.3, 1.2, 13], b.mat("#d8c8a0")));
  b.register("hokora", b.box("hokora", [0.6, 0.7, 0.6], [1.0, 0.35, 19], b.mat("#6a6a64")));
  b.sign("tk-s", ["吊り橋", "一度に　一人まで　渡橋可"], [0.9, 0.45], [0, 2.3, 25.9], Math.PI, { bg: "#604828", fg: "#ffeccc" });
  b.lamp("tk", [0, 3.8, 7.8], "#e0e8f0", 0.09, 6, true);
  b.lamp("tk", [0, 3.8, 18.2], "#e0e8f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tk-hito", [0.0, 0, 24.4], { ...fig, cloth: "#0a0c0e", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tk-hito2", [0, 0, 25.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
