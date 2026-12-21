import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ペット繁殖施設の飼育室（x=-3〜3, z=0〜11）。ケージの列 kago2、給餌台 kyuji、飼育日誌 shiiku、水槽 suisou、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#706c64");
  const wall = b.mat("#948f84");
  const ceil = b.mat("#585248");
  b.room("pt", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#1c1814"), { locked: true, interactive: false });
  b.register("kago2", b.box("kago2", [3.0, 1.6, 0.6], [-1.5, 0.8, 5], b.mat("#909890")));
  b.register("kyuji", b.box("kyuji", [1.0, 0.9, 0.6], [2.3, 0.45, 3], b.mat("#c0b890")));
  b.register("shiiku", b.box("shiiku", [0.5, 0.04, 0.4], [2.3, 0.95, 6.5], b.mat("#e8e0c8")));
  b.register("suisou", b.box("suisou", [1.4, 0.8, 0.5], [-2.2, 0.4, 9], b.mat("#203040")));
  b.sign("pt-s", ["飼育室", "動物の健康管理　徹底"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#40a080", fg: "#ffffff" });
  b.lamp("pt", [0, 2.4, 3.3], "#f0e8c8", 0.09, 6, true);
  b.lamp("pt", [0, 2.4, 7.699999999999999], "#f0e8c8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shiikuin", [1.8, 0, 8.8], { ...fig, cloth: "#a0a090", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shiikuin2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
