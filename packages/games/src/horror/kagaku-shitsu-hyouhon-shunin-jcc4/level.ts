import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 中学校の理科準備室（x=-3〜3, z=0〜11）。標本棚 hyouhon, 顕微鏡 kenbi, 骨格模型 kokkaku, 薬品庫 yakuhin, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a6a60");
  const wall = b.mat("#6a7a70");
  const ceil = b.mat("#222e28");
  b.room("kk", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060a08"), { locked: true, interactive: false });
  b.register("hyouhon", b.box("hyouhon", [1.0, 1.8, 0.4], [-2.3, 0.9, 3], b.mat("#8a7a60")));
  b.register("kenbi", b.box("kenbi", [0.3, 0.5, 0.3], [2.4, 0.95, 4.8], b.mat("#303030")));
  b.register("kokkaku", b.box("kokkaku", [0.5, 1.6, 0.4], [-2.4, 0.8, 7.5], b.mat("#e0dcd0")));
  b.register("yakuhin", b.box("yakuhin", [0.9, 1.8, 0.4], [2.3, 0.9, 9.2], b.mat("#4a5a50")));
  b.sign("kk-s", ["理科準備室", "標本点検　期末　三年"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#2c3830", fg: "#e0fff0" });
  b.lamp("kk", [0, 2.5999999999999996, 3.3], "#d0ffe0", 0.09, 6, true);
  b.lamp("kk", [0, 2.5999999999999996, 7.699999999999999], "#d0ffe0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kagaku-hito", [1.6, 0, 8.8], { ...fig, cloth: "#0c1410", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kagaku-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
