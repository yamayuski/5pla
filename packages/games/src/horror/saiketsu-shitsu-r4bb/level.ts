import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 健診センターの採血室（x=-3.5〜3.5, z=0〜11）。受付 uketsuke、電光掲示 display、採血台 bed、検体ケース case、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8c8c0");
  const wall = b.mat("#e0e0d8");
  const ceil = b.mat("#d0d0c8");
  b.room("clinic", [0, 0, 5.5], 7, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#406070"), { locked: true, interactive: false });
  b.register("uketsuke", b.box("uketsuke", [1.6, 1.0, 0.5], [-2.6, 0.5, 3], b.mat("#b0b8b8")));
  b.register("display", b.box("display", [1.2, 0.4, 0.1], [0, 2.1, 10.9], b.mat("#200808")));
  b.register("bed", b.box("bed", [0.9, 0.5, 2.0], [2.6, 0.45, 7], b.mat("#8090a0")));
  b.register("case", b.box("case", [0.6, 0.3, 0.4], [-2.8, 0.9, 8], b.mat("#d0d8d8")));
  b.sign("num", ["お待ちの番号", "０４１"], [0.8, 0.4], [3.45, 2.0, 4], -Math.PI / 2, { bg: "#101010", fg: "#ff5040" });
  b.lamp("clinic", [0, 2.5, 4], "#f0f8ff", 0.3, 8, true);
  b.lamp("clinic", [0, 2.5, 8], "#e8f0ff", 0.25, 8, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("patient", [0, 0, 9.5], { ...fig, cloth: "#8aa0b0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("nurse", [0, 0, 10.2], { ...fig, cloth: "#e8e8f0", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
