import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 介護施設の廊下とナースステーション（x=-3〜3, z=0〜13）。コール盤 callpanel, 車椅子 kuruma, 配薬カート cart, 面会記録 menkai, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c0c4b8");
  const wall = b.mat("#dcdfd4");
  const ceil = b.mat("#a0a498");
  b.room("kg", [0, 0, 6.5], 5, 13, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#161814"), { locked: true, interactive: false });
  b.register("callpanel", b.box("callpanel", [0.9, 0.6, 0.1], [-2.2, 1.4, 3.0], b.mat("#e8e8e0")));
  b.register("kuruma", b.box("kuruma", [0.6, 0.9, 0.7], [1.8, 0.45, 5], b.mat("#707880")));
  b.register("cart", b.box("cart", [0.6, 0.9, 0.5], [-2.0, 0.45, 8], b.mat("#a0b0a8")));
  b.register("menkai", b.box("menkai", [0.4, 0.05, 0.3], [1.9, 0.95, 9], b.mat("#f0f0e0")));
  b.sign("kg-s", ["施設", "夜勤　ナースコール対応"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#6a9a6a", fg: "#ffffff" });
  b.lamp("kg", [0, 2.5999999999999996, 3.9], "#f4fff0", 0.09, 6, true);
  b.lamp("kg", [0, 2.5999999999999996, 9.1], "#f4fff0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("nyusho", [1.2, 0, 11.0], { ...fig, cloth: "#d8d8d0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("nyusho2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
