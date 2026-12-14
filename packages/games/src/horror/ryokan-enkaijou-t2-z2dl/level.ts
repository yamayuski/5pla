import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 温泉旅館の大広間（x=-4〜4, z=0〜13）。座布団 zabuton, 膳 zen, 床の間の掛け軸 kakejiku, 襖 fusuma, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a09070");
  const wall = b.mat("#b0a080");
  const ceil = b.mat("#503820");
  b.room("re", [0, 0, 6.5], 8, 13, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050403"), { locked: true, interactive: false });
  b.register("zabuton", b.box("zabuton", [1.2, 0.1, 1.2], [-1.5, 0.05, 3], b.mat("#802030")));
  b.register("zen", b.box("zen", [0.8, 0.3, 0.5], [2.0, 0.15, 5.5], b.mat("#2a1a10")));
  b.register("kakejiku", b.box("kakejiku", [0.8, 1.6, 0.03], [-3.9, 1.6, 8], b.mat("#d8d0b0")));
  b.register("fusuma", b.box("fusuma", [1.8, 2.0, 0.05], [2.5, 1.0, 12], b.mat("#d8c898")));
  b.sign("re-s", ["大広間", "本日の宴会　終了　（お客様は　全員　ご退室済み）"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#403020", fg: "#f8e8b8" });
  b.lamp("re", [0, 2.8, 3.9], "#f8e0a0", 0.09, 6, true);
  b.lamp("re", [0, 2.8, 9.1], "#f8e0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("re-hito", [0.0, 0, 11.6], { ...fig, cloth: "#0a0806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("re-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
