import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 駅前の交番（x=-3〜3, z=0〜11）。拾得物台帳 daichou, 傘立て kasa, 机の電話 denwa, 遺失物棚 tana, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a6070");
  const wall = b.mat("#6a7080");
  const ceil = b.mat("#20242c");
  b.room("kb", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#06080c"), { locked: true, interactive: false });
  b.register("daichou", b.box("daichou", [0.5, 0.05, 0.35], [-2.2, 0.9, 3], b.mat("#e8e8d8")));
  b.register("kasa", b.box("kasa", [0.5, 0.9, 0.4], [2.4, 0.45, 4.6], b.mat("#304060")));
  b.register("denwa", b.box("denwa", [0.3, 0.2, 0.3], [-2.3, 0.95, 7.5], b.mat("#303030")));
  b.register("tana", b.box("tana", [1.4, 1.8, 0.4], [2.2, 0.9, 9.5], b.mat("#706860")));
  b.sign("kb-s", ["交番", "本日の拾得　三十一件"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#303848", fg: "#e8f0ff" });
  b.lamp("kb", [0, 2.5999999999999996, 3.3], "#d0e0ff", 0.09, 6, true);
  b.lamp("kb", [0, 2.5999999999999996, 7.699999999999999], "#d0e0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kouban-hito", [-1.8, 0, 8.8], { ...fig, cloth: "#10141c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kouban-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
