import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 路地裏（x=-1.5〜1.5, z=0〜26 の細長い通路）。塀 fence、室外機 ac、勝手口 backdoor、
 * 提灯 lantern、袋小路の壁 end（奥）。人影 walker は後方（来た道）側、standing は袋小路。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a4a46");
  const wall = b.mat("#5a504a");
  const ceil = b.mat("#101018");
  b.room("alley", [0, 0, 13], 3, 26, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 3.2, [0, 0.9, 2.1], wall);
  b.door("mouth", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#3a3a3a"), { locked: true, interactive: false });
  b.register("ac", b.box("ac", [0.5, 0.8, 0.8], [1.1, 0.4, 9], b.mat("#aaaaa0")));
  b.register("backdoor", b.box("backdoor", [0.1, 2.0, 0.9], [-1.45, 1.0, 14], b.mat("#6a4a3a"), { collide: false }));
  b.sign("lantern", ["居酒屋", "準備中"], [0.5, 0.5], [0, 2.3, 18], 0, { bg: "#e8a040", fg: "#402010", glow: 0.9 });
  b.sign("map", ["この先　行き止まり"], [0.8, 0.3], [1.45, 1.4, 20], -Math.PI / 2, { bg: "#d03030", fg: "#fff" });
  b.sign("end", ["ご近所の皆様へ", "夜間の通行をご遠慮ください"], [1.2, 0.5], [0, 1.6, 25.9], Math.PI, { bg: "#f0ecd8", fg: "#222" });
  b.lamp("alley", [0, 2.8, 6], "#ffd8a0", 0.4, 8, true);
  b.lamp("alley", [0, 2.8, 16], "#ffc880", 0.4, 8, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("walker", [0, 0, 3.0], { ...fig, cloth: "#202020" }, false).rotation.y = 0;
  b.figure("standing", [0, 0, 24], { ...fig, cloth: "#302828", longHair: true }, false).rotation.y = Math.PI;
  return {};
};
