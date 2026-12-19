import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 区役所の夜間窓口フロア（x=-3〜3, z=0〜11）。発券機 hakken, 電光掲示 keiji, 記入台 kinyu, 窓口の仕切り madoguchi, 非常口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8ccc8");
  const wall = b.mat("#a8aca8");
  const ceil = b.mat("#383c38");
  b.room("mg", [0, 0, 5.5], 6, 11, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020302"), { locked: true, interactive: false });
  b.register("hakken", b.box("hakken", [0.6, 1.2, 0.5], [-2.4, 0.6, 2.6], b.mat("#c04020")));
  b.register("keiji", b.box("keiji", [1.6, 0.5, 0.2], [0.0, 2.4, 6.0], b.mat("#101010")));
  b.register("kinyu", b.box("kinyu", [1.6, 1.0, 0.6], [2.0, 0.5, 4.6], b.mat("#a09070")));
  b.register("madoguchi", b.box("madoguchi", [2.0, 1.2, 0.3], [-1.6, 0.6, 8.4], b.mat("#b0b8b8")));
  b.sign("mg-s", ["窓口", "番号札を　お取りください　お待ちください"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#383c38", fg: "#f0ffe8" });
  b.lamp("mg", [0, 3.0, 3.3], "#f0ffe8", 0.09, 6, true);
  b.lamp("mg", [0, 3.0, 7.699999999999999], "#f0ffe8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("mg-hito", [0.0, 0, 9.6], { ...fig, cloth: "#030403", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("mg-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
