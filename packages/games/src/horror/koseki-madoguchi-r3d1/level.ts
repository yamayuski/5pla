import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 市役所の夜間窓口（x=-5〜5, z=0〜13）。番号札機 ticket（register）、呼出表示 display（register）、
 * 窓口 window（register）、書類棚 files（register）、出口 exit-door。人影 citizen は待合のベンチ、clerk は窓口の奥。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a8a8a0");
  const wall = b.mat("#d8dad4");
  const ceil = b.mat("#eaece8");
  b.room("shiyakusho", [0, 0, 6.5], 10, 13, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 10, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#4a5a6a"), { locked: true, interactive: false });
  b.register("ticket", b.box("ticket", [0.4, 1.0, 0.4], [-4.0, 0.5, 3], b.mat("#4a6a8a")));
  b.register("display", b.box("display", [1.4, 0.5, 0.1], [0, 2.2, 12.4], b.mat("#101010")));
  b.sign("display-t", ["呼出番号", "０３"], [1.2, 0.4], [0, 2.2, 12.34], Math.PI, { bg: "#101010", fg: "#e84040", glow: 0.7 });
  b.register("window", b.box("window", [3.0, 1.0, 0.7], [0, 0.5, 10.5], b.mat("#8a8a88")));
  b.register("files", b.box("files", [3.0, 2.0, 0.5], [3.0, 1.0, 12.6], b.mat("#8a7a5a")));
  for (let i = 0; i < 3; i++) {
    b.box("bench-" + i, [2.0, 0.45, 0.5], [-2.5 + i * 2.5, 0.22, 5], b.mat("#4a5a6a"));
  }
  b.lamp("shiyakusho", [-2, 2.7, 4], "#f4f8ff", 0.3, 9, true);
  b.lamp("shiyakusho", [2, 2.7, 9], "#eef4ff", 0.25, 9, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("citizen", [-2.5, 0, 5.6], { ...fig, cloth: "#707080", height: 1.0 }, false).rotation.y = Math.PI;
  b.figure("clerk", [0, 0, 11.6], { ...fig, cloth: "#202838", height: 1.05 }, false).rotation.y = Math.PI;
  return {};
};
