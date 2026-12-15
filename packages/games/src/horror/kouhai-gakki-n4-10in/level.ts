import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 高校の音楽準備室（x=-3〜3, z=0〜10）。ピアノ piano, 楽譜棚 gakufu, 音叉 onsa, 肖像画 shouzou, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#686050");
  const wall = b.mat("#787060");
  const ceil = b.mat("#383020");
  b.room("kg", [0, 0, 5.0], 6, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040403"), { locked: true, interactive: false });
  b.register("piano", b.box("piano", [1.6, 1.2, 0.7], [-2.0, 0.6, 3.5], b.mat("#101010")));
  b.register("gakufu", b.box("gakufu", [1.8, 1.8, 0.4], [2.4, 0.9, 5], b.mat("#704830")));
  b.register("onsa", b.box("onsa", [0.1, 0.3, 0.1], [0.5, 0.95, 6.5], b.mat("#c0c0c0")));
  b.register("shouzou", b.box("shouzou", [0.7, 0.9, 0.05], [-2.8, 1.8, 8.5], b.mat("#403830")));
  b.sign("kg-s", ["音楽準備室", "夜間　ピアノ　使用禁止　（調律師のみ）"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#504838", fg: "#fff0c8" });
  b.lamp("kg", [0, 2.5999999999999996, 3.0], "#f0e0b0", 0.09, 6, true);
  b.lamp("kg", [0, 2.5999999999999996, 7.0], "#f0e0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kg-hito", [0.0, 0, 8.8], { ...fig, cloth: "#0a0806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kg-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
