import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 中学校の理科準備室と廊下（x=-2.5〜2.5, z=0〜11）。標本棚 hyouhon, 顕微鏡 kenbikyo, 薬品棚 yakuhin, 黒板 kokuban, 廊下の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a0a090");
  const wall = b.mat("#808070");
  const ceil = b.mat("#10120e");
  b.room("rk", [0, 0, 5.5], 5, 11, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000100"), { locked: true, interactive: false });
  b.register("hyouhon", b.box("hyouhon", [0.8, 1.7, 0.6], [-2.0, 0.85, 2.4], b.mat("#d8d4c0")));
  b.register("kenbikyo", b.box("kenbikyo", [0.4, 0.5, 0.3], [1.8, 0.95, 4.2], b.mat("#303030")));
  b.register("yakuhin", b.box("yakuhin", [0.5, 2.0, 1.6], [-2.2, 1.0, 6.4], b.mat("#5a6a5a")));
  b.register("kokuban", b.box("kokuban", [1.8, 1.0, 0.1], [1.0, 1.5, 8.6], b.mat("#1a3a2a")));
  b.sign("rk-s", ["準備室", "理科準備室　生徒は　立入禁止"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#10120e", fg: "#e8f0d0" });
  b.lamp("rk", [0, 2.8, 3.3], "#e8f0d0", 0.09, 6, true);
  b.lamp("rk", [0, 2.8, 7.699999999999999], "#e8f0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("rk-hito", [0.0, 0, 9.4], { ...fig, cloth: "#020300", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("rk-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
