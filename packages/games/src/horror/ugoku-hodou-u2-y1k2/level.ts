import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 空港の動く歩道の通路（x=-1.5〜1.5, z=0〜16）。案内板 annai, 手すり tesuri, 荷物カート cart, 非常ボタン hijou, 搭乗口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8ccd0");
  const wall = b.mat("#a0a4a8");
  const ceil = b.mat("#e8ecf0");
  b.room("ug", [0, 0, 8.0], 3, 16, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020204"), { locked: true, interactive: false });
  b.register("annai", b.box("annai", [0.8, 0.6, 0.1], [-1.3, 2.0, 4], b.mat("#2050a0")));
  b.register("tesuri", b.box("tesuri", [0.1, 1.0, 3.0], [1.4, 0.5, 7], b.mat("#303030")));
  b.register("cart", b.box("cart", [0.6, 0.9, 0.9], [-1.0, 0.45, 10], b.mat("#808080")));
  b.register("hijou", b.box("hijou", [0.2, 0.2, 0.1], [1.4, 1.2, 12], b.mat("#c02020")));
  b.sign("ug-s", ["歩道", "この先　搭乗口　まで　　逆走　禁止"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#2060a0", fg: "#ffffff" });
  b.lamp("ug", [0, 3.0, 4.8], "#f0f8ff", 0.09, 6, true);
  b.lamp("ug", [0, 3.0, 11.2], "#f0f8ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ug-hito", [0.0, 0, 14.6], { ...fig, cloth: "#0a0a0e", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ug-hito2", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
