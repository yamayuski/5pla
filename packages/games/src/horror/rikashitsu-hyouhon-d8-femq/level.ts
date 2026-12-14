import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 中学校の理科準備室（x=-3〜3, z=0〜11）。標本棚 hyouhon, 骨格模型 kokkaku, 顕微鏡 kenbikyo, 流し nagashi, 廊下側の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a8068");
  const wall = b.mat("#8a9078");
  const ceil = b.mat("#3a4030");
  b.room("rk", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040504"), { locked: true, interactive: false });
  b.register("hyouhon", b.box("hyouhon", [1.8, 1.8, 0.5], [-2.0, 0.9, 3], b.mat("#6a5a3a")));
  b.register("kokkaku", b.box("kokkaku", [0.5, 1.7, 0.4], [2.4, 0.85, 5], b.mat("#e8e4d0")));
  b.register("kenbikyo", b.box("kenbikyo", [0.3, 0.4, 0.3], [0.2, 0.95, 7], b.mat("#303030")));
  b.register("nagashi", b.box("nagashi", [1.0, 0.9, 0.6], [-2.4, 0.45, 9], b.mat("#a0a498")));
  b.sign("rk-s", ["理科準備室", "私語厳禁　標本には　触れないこと"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#404830", fg: "#e8f0c8" });
  b.lamp("rk", [0, 2.5999999999999996, 3.3], "#d8f0b0", 0.09, 6, true);
  b.lamp("rk", [0, 2.5999999999999996, 7.699999999999999], "#d8f0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("rk-hito", [0.0, 0, 9.8], { ...fig, cloth: "#0a0c08", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("rk-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
