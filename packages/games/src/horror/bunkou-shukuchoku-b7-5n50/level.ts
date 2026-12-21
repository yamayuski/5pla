import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山の分校の教室と廊下（x=-3.5〜3.5, z=0〜12）。出席簿 shusseki, 黒板 kokuban, 木の机 tsukue, オルガン organ, 昇降口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a89878");
  const wall = b.mat("#b8a888");
  const ceil = b.mat("#6a5a40");
  b.room("bk", [0, 0, 6.0], 7, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050403"), { locked: true, interactive: false });
  b.register("shusseki", b.box("shusseki", [0.3, 0.03, 0.22], [0.8, 0.9, 2], b.mat("#6a4a30")));
  b.register("kokuban", b.box("kokuban", [3.0, 1.2, 0.1], [0, 1.6, 11.8], b.mat("#1c3a2a")));
  b.register("tsukue", b.box("tsukue", [0.6, 0.7, 0.5], [-1.8, 0.35, 6], b.mat("#8a6a40")));
  b.register("organ", b.box("organ", [1.0, 1.0, 0.5], [2.8, 0.5, 8], b.mat("#5a3a20")));
  b.sign("bk-s", ["教室", "出席簿　（二名）"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#4a5a40", fg: "#f0f0d8" });
  b.lamp("bk", [0, 2.8, 3.5999999999999996], "#ffe8b0", 0.09, 6, true);
  b.lamp("bk", [0, 2.8, 8.399999999999999], "#ffe8b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("bk-hito", [-2.5, 0, 10.5], { ...fig, cloth: "#0a0806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("bk-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
