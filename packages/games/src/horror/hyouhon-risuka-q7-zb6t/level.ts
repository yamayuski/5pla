import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 学校の理科準備室（x=-2.5〜2.5, z=0〜9）。標本棚 hyouhon, 人体模型 moke, 顕微鏡 kenbi, 薬品庫 yakuhin, 廊下側の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b0b8a0");
  const wall = b.mat("#c0c8b0");
  const ceil = b.mat("#505848");
  b.room("hy", [0, 0, 4.5], 5, 9, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020302"), { locked: true, interactive: false });
  b.register("hyouhon", b.box("hyouhon", [1.6, 1.8, 0.5], [-1.8, 0.9, 2.5], b.mat("#806848")));
  b.register("moke", b.box("moke", [0.5, 1.7, 0.4], [1.8, 0.85, 4.0], b.mat("#e0b090")));
  b.register("kenbi", b.box("kenbi", [0.4, 0.5, 0.3], [-2.0, 0.9, 5.5], b.mat("#303030")));
  b.register("yakuhin", b.box("yakuhin", [1.2, 1.6, 0.5], [1.8, 0.8, 7.0], b.mat("#587058")));
  b.sign("hy-s", ["準備室", "試験前日　実験器具　持出禁止"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#406040", fg: "#f0ffe0" });
  b.lamp("hy", [0, 2.5999999999999996, 2.6999999999999997], "#e8f0d0", 0.09, 6, true);
  b.lamp("hy", [0, 2.5999999999999996, 6.3], "#e8f0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hy-hito", [0.0, 0, 7.6], { ...fig, cloth: "#08080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hy-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
