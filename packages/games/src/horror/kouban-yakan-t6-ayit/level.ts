import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 交番の中（x=-2.5〜2.5, z=0〜9）。受付机 ukezuke, 拾得物棚 shuutoku, 電話 denwa, 手配書 tehai, 出入口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a8b0b8");
  const wall = b.mat("#b8c0c8");
  const ceil = b.mat("#505860");
  b.room("kb", [0, 0, 4.5], 5, 9, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030304"), { locked: true, interactive: false });
  b.register("ukezuke", b.box("ukezuke", [1.6, 0.8, 0.7], [-1.2, 0.4, 3], b.mat("#707880")));
  b.register("shuutoku", b.box("shuutoku", [1.2, 1.6, 0.4], [1.8, 0.8, 4.5], b.mat("#808890")));
  b.register("denwa", b.box("denwa", [0.3, 0.2, 0.3], [-1.2, 0.9, 3], b.mat("#202020")));
  b.register("tehai", b.box("tehai", [0.8, 0.6, 0.05], [2.4, 1.6, 7], b.mat("#e0e0c0")));
  b.sign("kb-s", ["交番", "巡回中　ご用の方は　電話を　ご利用ください"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#204880", fg: "#e8f4ff" });
  b.lamp("kb", [0, 2.5999999999999996, 2.6999999999999997], "#e8f0ff", 0.09, 6, true);
  b.lamp("kb", [0, 2.5999999999999996, 6.3], "#e8f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kb-hito", [0.0, 0, 7.6], { ...fig, cloth: "#04060a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kb-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
