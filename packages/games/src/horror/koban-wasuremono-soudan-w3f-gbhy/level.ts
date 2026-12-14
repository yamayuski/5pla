import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の交番（x=-2.5〜2.5, z=0〜9）。遺失物台帳 daichou, 無線機 musen, 傘の山 kasa, 赤色灯のスイッチ switch, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a9078");
  const wall = b.mat("#a0a890");
  const ceil = b.mat("#505848");
  b.room("kb", [0, 0, 4.5], 5, 9, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080a06"), { locked: true, interactive: false });
  b.register("daichou", b.box("daichou", [0.5, 0.05, 0.35], [0.5, 0.85, 2.5], b.mat("#e8e0c8")));
  b.register("musen", b.box("musen", [0.2, 0.25, 0.15], [-2.2, 0.95, 2], b.mat("#303030")));
  b.register("kasa", b.box("kasa", [0.5, 0.8, 0.5], [2.0, 0.4, 5], b.mat("#506070")));
  b.register("switch", b.box("switch", [0.15, 0.15, 0.05], [-2.4, 1.4, 6], b.mat("#d02020")));
  b.sign("kb-s", ["交番", "お困りの方は　ご相談ください"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#505848", fg: "#f0ffe0" });
  b.lamp("kb", [0, 2.4, 2.6999999999999997], "#f0ffe0", 0.09, 6, true);
  b.lamp("kb", [0, 2.4, 6.3], "#f0ffe0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kb-hito", [1.5, 0, 6.6], { ...fig, cloth: "#10140c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kb-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
