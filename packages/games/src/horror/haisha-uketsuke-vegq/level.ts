import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 歯科医院の診察室（x=-3〜3, z=0〜11）。診察台 shinsatsu, 無影灯 mukage, レントゲン写真 rentgen, 吸引器 kyuin, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#d8e0e4");
  const wall = b.mat("#eef4f6");
  const ceil = b.mat("#8890a0");
  b.room("hs2", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#10161c"), { locked: true, interactive: false });
  b.register("shinsatsu", b.box("shinsatsu", [0.8, 1.0, 2.0], [-1.8, 0.5, 4], b.mat("#406080")));
  b.register("mukage", b.box("mukage", [0.8, 0.3, 0.8], [-1.8, 2.4, 4], b.mat("#e0e8f0")));
  b.register("rentgen", b.box("rentgen", [0.6, 0.5, 0.05], [2.8, 1.6, 6], b.mat("#101820")));
  b.register("kyuin", b.box("kyuin", [0.2, 1.0, 0.2], [2.5, 0.5, 8.5], b.mat("#a0b0b8")));
  b.sign("hs2-s", ["診察室", "本日　受付終了"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#305878", fg: "#f0f8ff" });
  b.lamp("hs2", [0, 2.5999999999999996, 3.3], "#f0faff", 0.09, 6, true);
  b.lamp("hs2", [0, 2.5999999999999996, 7.699999999999999], "#f0faff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kanja-ha", [1.7, 0, 9], { ...fig, cloth: "#a8b0b8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kanja-ha2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
