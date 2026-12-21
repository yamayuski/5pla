import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 市民プールの見学通路とプールサイド（x=-3〜3, z=0〜12）。監視台 kanshi, コースロープ rope, 浮き輪 ukiwa, 時計 tokei, 更衣室 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8aa0a8");
  const wall = b.mat("#5a7078");
  const ceil = b.mat("#1a3040");
  b.room("pl", [0, 0, 6.0], 6, 12, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010408"), { locked: true, interactive: false });
  b.register("kanshi", b.box("kanshi", [0.8, 1.6, 0.8], [-2.2, 0.8, 3.0], b.mat("#d0d0c8")));
  b.register("rope", b.box("rope", [0.2, 0.1, 6.0], [0.0, 0.05, 6.0], b.mat("#d04040")));
  b.register("ukiwa", b.box("ukiwa", [0.6, 0.3, 0.6], [2.3, 0.15, 5.4], b.mat("#f0a020")));
  b.register("tokei", b.box("tokei", [0.8, 0.8, 0.1], [2.8, 2.8, 9.0], b.mat("#f0f0f0")));
  b.sign("pl-s", ["プールサイド", "走らない　飛び込まない　一人で泳がない"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#1a3040", fg: "#c0f0ff" });
  b.lamp("pl", [0, 3.8, 3.5999999999999996], "#c0f0ff", 0.09, 6, true);
  b.lamp("pl", [0, 3.8, 8.399999999999999], "#c0f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("pl-hito", [0.0, 0, 10.4], { ...fig, cloth: "#04070a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("pl-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
