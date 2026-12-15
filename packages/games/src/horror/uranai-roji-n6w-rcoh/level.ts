import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 路地の占いブース（x=-2.5〜2.5, z=0〜10）。占い机 tsukue, 水晶玉 suisho, タロット tarot, 提灯 chochin, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a2a4a");
  const wall = b.mat("#5a3a5a");
  const ceil = b.mat("#2a1a2a");
  b.room("ur", [0, 0, 5.0], 5, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060406"), { locked: true, interactive: false });
  b.register("tsukue", b.box("tsukue", [1.4, 0.8, 0.8], [0, 0.4, 2.5], b.mat("#301830")));
  b.register("suisho", b.box("suisho", [0.3, 0.3, 0.3], [-1.9, 1.0, 4.5], b.mat("#a0b0e0")));
  b.register("tarot", b.box("tarot", [0.5, 0.02, 0.7], [1.8, 0.9, 6], b.mat("#e0d0a0")));
  b.register("chochin", b.box("chochin", [0.4, 0.5, 0.4], [-2.0, 1.8, 8], b.mat("#d04040")));
  b.sign("ur-s", ["占い処", "本日最後の　お客様　（占い代は　お客様の　一部）"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#402040", fg: "#ffd0ff" });
  b.lamp("ur", [0, 2.4, 3.0], "#ff90ff", 0.09, 6, true);
  b.lamp("ur", [0, 2.4, 7.0], "#ff90ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ur-hito", [0.0, 0, 8.8], { ...fig, cloth: "#0a060a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ur-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
