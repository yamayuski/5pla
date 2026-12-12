import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 美術館の展示室（x=-3〜3, z=0〜12）。肖像画 shouzou, 彫刻 chokoku, 展示ケース case2, 順路矢印 yajirushi, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#d8d0c0");
  const wall = b.mat("#a8a090");
  const ceil = b.mat("#c8c0b0");
  b.room("bj", [0, 0, 6.0], 7, 12, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060606"), { locked: true, interactive: false });
  b.register("shouzou", b.box("shouzou", [1.4, 1.8, 0.1], [-2.6, 2.0, 5], b.mat("#5a3a20")));
  b.register("chokoku", b.box("chokoku", [0.6, 1.8, 0.6], [2.2, 0.9, 5.5], b.mat("#d8d8d0")));
  b.register("case2", b.box("case2", [1.2, 1.0, 0.8], [-1.5, 0.5, 8], b.mat("#a0c0c8")));
  b.register("yajirushi", b.box("yajirushi", [0.8, 0.05, 0.5], [2.0, 0.03, 8.5], b.mat("#c04030")));
  b.sign("bj-s", ["展示室", "閉館　十七時"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#6a5a40", fg: "#f0e8d0" });
  b.lamp("bj", [0, 3.8, 3.5999999999999996], "#f0e8d0", 0.09, 6, true);
  b.lamp("bj", [0, 3.8, 8.399999999999999], "#f0e8d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kenshi", [1.6, 0, 9.8], { ...fig, cloth: "#1a1a1a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kenshi2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
