import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 屋内プールの監視台と更衣室入口（x=-3〜3, z=0〜12）。監視台 kanshi, コースロープ course, 時計 tokei3, ビート板 bito, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8ab0c0");
  const wall = b.mat("#6a98a8");
  const ceil = b.mat("#4a7888");
  b.room("pk", [0, 0, 6.0], 7, 12, 5.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 5.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#04080a"), { locked: true, interactive: false });
  b.register("kanshi", b.box("kanshi", [0.8, 1.8, 0.8], [-2.4, 0.9, 3.5], b.mat("#e0e0e0")));
  b.register("course", b.box("course", [0.1, 0.1, 6.0], [0.0, 0.1, 6], b.mat("#e04040")));
  b.register("tokei3", b.box("tokei3", [0.6, 0.6, 0.1], [2.8, 3.0, 5], b.mat("#f0f0f0")));
  b.register("bito", b.box("bito", [0.6, 0.1, 0.4], [2.0, 0.05, 8.5], b.mat("#4060d0")));
  b.sign("pk-s", ["プールサイド", "遊泳時間　九時〜二十時"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#3a8aa0", fg: "#ffffff" });
  b.lamp("pk", [0, 4.8, 3.5999999999999996], "#c0f0f0", 0.09, 6, true);
  b.lamp("pk", [0, 4.8, 8.399999999999999], "#c0f0f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("oyogi", [0, 0, 9.6], { ...fig, cloth: "#102030", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("oyogi2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
