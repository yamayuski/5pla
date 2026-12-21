import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 雑居ビルの貸会議室（x=-3〜3, z=0〜12）。議事録 gijiroku, ホワイトボード wb, プロジェクター proj, 椅子 isu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#58585c");
  const wall = b.mat("#68686c");
  const ceil = b.mat("#222226");
  b.room("kgs", [0, 0, 6.0], 6, 12, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060608"), { locked: true, interactive: false });
  b.register("gijiroku", b.box("gijiroku", [0.4, 0.05, 0.3], [-1.6, 0.78, 3], b.mat("#e8e8e0")));
  b.register("wb", b.box("wb", [1.6, 1.0, 0.05], [2.4, 1.5, 4.9], b.mat("#f4f4f4")));
  b.register("proj", b.box("proj", [0.4, 0.2, 0.3], [0, 2.2, 5.5], b.mat("#303034")));
  b.register("isu", b.box("isu", [0.5, 0.9, 0.5], [2.0, 0.45, 8.5], b.mat("#404048")));
  b.sign("kgs-s", ["会議室", "定例会　出席　七名"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#303038", fg: "#fcfcff" });
  b.lamp("kgs", [0, 2.4, 3.5999999999999996], "#f0f0ff", 0.09, 6, true);
  b.lamp("kgs", [0, 2.4, 8.399999999999999], "#f0f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kaigi-kage", [-1.4, 0, 9.4], { ...fig, cloth: "#101014", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kaigi-kage2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
