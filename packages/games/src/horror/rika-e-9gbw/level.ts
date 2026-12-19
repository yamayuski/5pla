import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 校舎の理科準備室と理科室（x=-2.5〜2.5, z=0〜11）。標本棚 hyohon, 人体模型 mokei, 顕微鏡 kenbi, 黒板 kokuban, 廊下への戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#707868");
  const wall = b.mat("#54604c");
  const ceil = b.mat("#1e2418");
  b.room("rk", [0, 0, 5.5], 5, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010200"), { locked: true, interactive: false });
  b.register("hyohon", b.box("hyohon", [1.4, 1.6, 0.4], [-1.8, 0.8, 3.0], b.mat("#4a5a4a")));
  b.register("mokei", b.box("mokei", [0.5, 1.7, 0.4], [1.8, 0.85, 5.5], b.mat("#d0b0a0")));
  b.register("kenbi", b.box("kenbi", [0.4, 0.5, 0.3], [-1.5, 0.9, 7.8], b.mat("#303030")));
  b.register("kokuban", b.box("kokuban", [2.0, 1.0, 0.1], [0.0, 1.6, 10.8], b.mat("#1a3020")));
  b.sign("rk-s", ["理科室", "標本に　触れないこと　先生"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#1e2418", fg: "#d0f0d0" });
  b.lamp("rk", [0, 2.5999999999999996, 3.3], "#d0f0d0", 0.09, 6, true);
  b.lamp("rk", [0, 2.5999999999999996, 7.699999999999999], "#d0f0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("rk-hito", [0.0, 0, 9.2], { ...fig, cloth: "#050804", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("rk-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
