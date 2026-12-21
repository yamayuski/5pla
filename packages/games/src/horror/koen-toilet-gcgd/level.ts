import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 公園の公衆トイレ（x=-2.5〜2.5, z=0〜10）。個室のドア kosshitsu、手洗い場の鏡 kagami5、清掃チェック表 checksheet、掃除用具入れ yougu、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#9aa09a");
  const wall = b.mat("#b8bcb4");
  const ceil = b.mat("#808880");
  b.room("kt3", [0, 0, 5.0], 5, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#303430"), { locked: true, interactive: false });
  b.register("kosshitsu", b.box("kosshitsu", [3.0, 2.0, 0.1], [0, 1.0, 8.5], b.mat("#6a8878")));
  b.register("kagami5", b.box("kagami5", [1.2, 0.9, 0.04], [-2.45, 1.5, 4], b.mat("#c0d0d8")));
  b.register("checksheet", b.box("checksheet", [0.4, 0.5, 0.03], [2.45, 1.4, 3.5], b.mat("#e8e0c8")));
  b.register("yougu", b.box("yougu", [0.6, 1.8, 0.5], [2.1, 0.9, 6], b.mat("#707870")));
  b.sign("kt2-s", ["公衆トイレ", "夜間　清掃中"], [0.8, 0.4], [0, 2.2, 9.9], Math.PI, { bg: "#2060a0", fg: "#ffffff" });
  b.lamp("kt3", [0, 2.4, 3], "#d8e8d8", 0.1, 5, true);
  b.lamp("kt3", [0, 2.4, 7], "#d0e0d0", 0.08, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("onnanoko", [-1.8, 0, 8.4], { ...fig, cloth: "#c0b0a0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("onnanoko2", [0, 0, 9.2], { ...fig, cloth: "#100c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
