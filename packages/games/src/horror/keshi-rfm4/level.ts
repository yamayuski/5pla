import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の教室（x=-3〜3, z=0〜10）。黒板 kokuban, 机 tsukue, 掃除用具入れ souji, 窓 mado, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#889088");
  const wall = b.mat("#404840");
  const ceil = b.mat("#050805");
  b.room("ke", [0, 0, 5.0], 6, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010101"), { locked: true, interactive: false });
  b.register("kokuban", b.box("kokuban", [3.0, 1.2, 0.1], [0.0, 1.4, 9.8], b.mat("#203828")));
  b.register("tsukue", b.box("tsukue", [0.8, 0.7, 0.6], [-1.5, 0.35, 4.0], b.mat("#a08050")));
  b.register("souji", b.box("souji", [0.6, 1.8, 0.5], [2.6, 0.9, 1.5], b.mat("#707870")));
  b.register("mado", b.box("mado", [0.1, 1.0, 1.6], [-2.9, 1.5, 6.0], b.mat("#304050")));
  b.sign("ke-s", ["教室", "落書き　ぜんぶ　消すこと　日直"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#050805", fg: "#d8ffd8" });
  b.lamp("ke", [0, 2.5999999999999996, 3.0], "#d8ffd8", 0.09, 6, true);
  b.lamp("ke", [0, 2.5999999999999996, 7.0], "#d8ffd8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ke-hito", [0.0, 0, 8.6], { ...fig, cloth: "#020302", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ke-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
