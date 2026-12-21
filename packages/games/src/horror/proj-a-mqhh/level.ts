import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古い校舎の理科室（x=-2.5〜2.5, z=0〜11）。映写機 eisha, 黒板 kokuban, 人体模型でない標本棚 hyohon, 暗幕 anmaku, 廊下への戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a7a68");
  const wall = b.mat("#5a5a48");
  const ceil = b.mat("#22221a");
  b.room("pj", [0, 0, 5.5], 5, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020201"), { locked: true, interactive: false });
  b.register("eisha", b.box("eisha", [0.5, 0.4, 0.6], [-1.8, 0.9, 3.0], b.mat("#505048")));
  b.register("kokuban", b.box("kokuban", [2.4, 1.2, 0.1], [0, 1.4, 10.8], b.mat("#1c3028")));
  b.register("hyohon", b.box("hyohon", [0.8, 1.6, 0.4], [2.0, 0.8, 6.0], b.mat("#6a5a40")));
  b.register("anmaku", b.box("anmaku", [1.0, 2.0, 0.1], [-2.4, 1.2, 7.5], b.mat("#101010")));
  b.sign("pj-s", ["理科室", "映写機に　さわるな　上映中"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#22221a", fg: "#f0f0d0" });
  b.lamp("pj", [0, 2.5999999999999996, 3.3], "#f0f0d0", 0.09, 6, true);
  b.lamp("pj", [0, 2.5999999999999996, 7.699999999999999], "#f0f0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("pj-hito", [0.0, 0, 9.4], { ...fig, cloth: "#060603", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("pj-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
