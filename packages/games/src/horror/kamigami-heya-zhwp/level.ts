import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 市役所の夜間窓口（x=-3.5〜3.5, z=0〜12）。窓口カウンター madoguchi, 整理券機 seiri, 申請書棚 shinsei, 掲示板 keiji, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#78807c");
  const wall = b.mat("#b0b8b4");
  const ceil = b.mat("#c8d0cc");
  b.room("km", [0, 0, 6.0], 7, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#485048"), { locked: true, interactive: false });
  b.register("madoguchi", b.box("madoguchi", [3.0, 1.0, 0.8], [0, 0.5, 5], b.mat("#a8b0a8")));
  b.register("seiri", b.box("seiri", [0.5, 1.2, 0.4], [3.2, 0.6, 3.5], b.mat("#c82828")));
  b.register("shinsei", b.box("shinsei", [0.5, 1.8, 2.0], [-3.2, 0.9, 8], b.mat("#8a6a48")));
  b.register("keiji", b.box("keiji", [1.6, 1.0, 0.05], [0, 1.8, 11.9], b.mat("#e8e0d0")));
  b.sign("km-s", ["夜間窓口", "転入・転出　受付中"], [0.9, 0.5], [0, 2.4, 11.9], Math.PI, { bg: "#206840", fg: "#ffffff" });
  b.lamp("km", [0, 2.7, 4], "#f0f4f0", 0.14, 7, true);
  b.lamp("km", [0, 2.7, 9], "#e8ece8", 0.12, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shinsei2", [2.4, 0, 8.5], { ...fig, cloth: "#383c38", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kakaricho", [0, 0, 10.8], { ...fig, cloth: "#101410", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
