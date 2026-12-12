import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 保育園のお遊戯室（x=-3〜3, z=0〜12）。積み木 tsumiki, 滑り台 suberi, ピアノ piano2, 掲示板 keiji, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#e8c878");
  const wall = b.mat("#f8e0a0");
  const ceil = b.mat("#a08850");
  b.room("hk", [0, 0, 6.0], 6, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#302818"), { locked: true, interactive: false });
  b.register("tsumiki", b.box("tsumiki", [0.8, 0.9, 0.8], [-2.2, 0.45, 3.5], b.mat("#d04040")));
  b.register("suberi", b.box("suberi", [0.8, 1.0, 1.6], [2.3, 0.5, 5], b.mat("#40a0d0")));
  b.register("piano2", b.box("piano2", [1.2, 1.0, 0.5], [-2.4, 0.5, 8], b.mat("#302020")));
  b.register("keiji", b.box("keiji", [1.2, 0.8, 0.1], [2.9, 1.5, 9], b.mat("#f0e8c8")));
  b.sign("hk-s", ["お遊戯室", "おかたづけ　できたかな"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#e08030", fg: "#ffffff" });
  b.lamp("hk", [0, 2.5999999999999996, 3.5999999999999996], "#fff0b8", 0.09, 6, true);
  b.lamp("hk", [0, 2.5999999999999996, 8.399999999999999], "#fff0b8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("oshiire-k", [-1.7, 0, 9.5], { ...fig, cloth: "#c8a050", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("oshiire-k2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
