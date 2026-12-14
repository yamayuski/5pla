import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 観測船の船首甲板（x=-2.5〜2.5, z=0〜15）。観測機器 kiki, 救命ボート boat, 手すり tesuri, 探照灯 tanshou, 船内への扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a7480");
  const wall = b.mat("#7a8490");
  const ceil = b.mat("#2a3440");
  b.room("ry", [0, 0, 7.5], 5, 15, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010204"), { locked: true, interactive: false });
  b.register("kiki", b.box("kiki", [0.8, 1.0, 0.6], [-1.6, 0.5, 3.5], b.mat("#808890")));
  b.register("boat", b.box("boat", [1.8, 0.8, 0.8], [1.6, 0.4, 6.5], b.mat("#d06020")));
  b.register("tanshou", b.box("tanshou", [0.5, 0.6, 0.5], [-1.8, 1.4, 10], b.mat("#e0e0c0")));
  b.register("tesuri", b.box("tesuri", [0.1, 1.0, 3.0], [2.4, 0.5, 12], b.mat("#a0a8b0")));
  b.sign("ry-s", ["船首甲板", "夜間　甲板への出入りは　二名以上で"], [0.9, 0.45], [0, 2.3, 14.9], Math.PI, { bg: "#283848", fg: "#d8ecff" });
  b.lamp("ry", [0, 3.0, 4.5], "#d8ecff", 0.09, 6, true);
  b.lamp("ry", [0, 3.0, 10.5], "#d8ecff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ry-hito", [0.0, 0, 13.6], { ...fig, cloth: "#04060a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ry-hito2", [0, 0, 14.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
