import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 区役所ロビー（x=-6〜6, z=0〜14）。整理券発券機 ticket（register）、呼出表示 display（sign）、窓口 window-a/b（register）、
 * 待合椅子 chair-0〜3、出口 exit-door。人影 citizen は待合、clerk は窓口の奥。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#9a9a94");
  const wall = b.mat("#e4e4dc");
  const ceil = b.mat("#f0f0e8");
  b.room("lobby", [0, 0, 7], 12, 14, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 12, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#4a5a6a"), { locked: true, interactive: false });
  b.register("ticket", b.box("ticket", [0.5, 1.2, 0.4], [-3, 0.6, 1.6], b.mat("#2a5a8a")));
  b.sign("display", ["ただいまの番号", "０３７"], [2.4, 0.8], [0, 2.4, 13.94], Math.PI, { bg: "#101010", fg: "#ff6040", glow: 0.9 });
  b.register("window-a", b.box("window-a", [2.0, 1.0, 0.5], [-3, 0.5, 13.2], b.mat("#8a8a90")));
  b.register("window-b", b.box("window-b", [2.0, 1.0, 0.5], [3, 0.5, 13.2], b.mat("#8a8a90")));
  for (let i = 0; i < 4; i++) {
    b.box("chair-" + i, [2.4, 0.45, 0.5], [i % 2 === 0 ? -3.5 : 3.5, 0.23, 5 + Math.floor(i / 2) * 3], b.mat("#3a5a7a"));
  }
  b.sign("rule", ["夜間窓口", "受付は二十時まで"], [1.4, 0.5], [-5.95, 1.8, 6], Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.lamp("lobby", [-3, 3.1, 5], "#f4f8ff", 0.4, 10, true);
  b.lamp("lobby", [3, 3.1, 11], "#f4f8ff", 0.4, 10, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("citizen", [3.5, 0, 6.5], { ...fig, cloth: "#4a4a50" }, false).rotation.y = -Math.PI / 2;
  b.figure("clerk", [3, 0, 13.7], { ...fig, cloth: "#2a3a4a", height: 1.05 }, false).rotation.y = Math.PI;
  return {};
};
