import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 保育園の保育室（x=-3〜3, z=0〜10）。布団 futon、おもちゃ箱 toybox、連絡帳 note、壁の絵 crayon、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8a878");
  const wall = b.mat("#f4e8d0");
  const ceil = b.mat("#f0e0c0");
  b.room("hoi", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#907850"), { locked: true, interactive: false });
  b.register("futon", b.box("futon", [0.8, 0.15, 1.4], [-2.2, 0.08, 4], b.mat("#e8a8b8")));
  b.register("toybox", b.box("toybox", [0.9, 0.6, 0.6], [2.4, 0.3, 5], b.mat("#d89840")));
  b.register("note", b.box("note", [0.4, 0.05, 0.3], [2.5, 0.8, 8], b.mat("#f0f0e0")));
  b.register("crayon", b.box("crayon", [1.2, 0.9, 0.05], [0, 1.5, 9.9], b.mat("#f8d880")));
  b.sign("ohiru-s", ["おひるね", "ななにん"], [0.8, 0.4], [-2.95, 2.0, 7], Math.PI / 2, { bg: "#402818", fg: "#ffe0a0" });
  b.lamp("hoi", [0, 2.5, 3.5], "#ffe8c0", 0.2, 7, true);
  b.lamp("hoi", [0, 2.5, 7.5], "#ffe0b0", 0.18, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kid", [-2.2, 0, 6.5], { ...fig, cloth: "#e8b868", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sensei", [0, 0, 9.4], { ...fig, cloth: "#403040", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
