import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 鍾乳洞の順路（x=-3〜3, z=0〜24 の細長い洞）。順路板 arrow-1〜3（sign）、落石注意 warn（register）、
 * 出口の鉄格子 gate（door）。ライトグループ cave-a / cave-b / cave-c。人影 guide は順路の奥、crawler は岩陰。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a564e");
  const wall = b.mat("#7a746a");
  const ceil = b.mat("#4a463e");
  b.room("cave", [0, 0, 12], 6, 24, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 1.0, 2.1], wall);
  b.door("exit-door", [-0.5, 0, 0], 1.0, 2.1, 0, b.mat("#3a3a3a"), { locked: true, interactive: false });
  for (let i = 0; i < 6; i++) {
    const x = i % 2 === 0 ? -2.0 : 2.0;
    b.box("rock-" + i, [0.8, 1.6 + (i % 3) * 0.4, 0.8], [x, 0.9, 3 + i * 3.6], b.mat("#6a645a"));
  }
  b.register("stalag", b.cylinder("stalag", 3.0, 0.5, [0, 1.5, 14], b.mat("#8a847a")));
  b.sign("arrow-1", ["順路 →", "出口まで 300m"], [1.0, 0.4], [-2.95, 1.6, 6], Math.PI / 2, { bg: "#1a4a8a", fg: "#fff" });
  b.sign("arrow-2", ["順路 →", "出口まで 280m"], [1.0, 0.4], [2.95, 1.6, 12], -Math.PI / 2, { bg: "#1a4a8a", fg: "#fff" });
  b.sign("arrow-3", ["順路 →", "出口まで 300m"], [1.0, 0.4], [-2.95, 1.6, 18], Math.PI / 2, { bg: "#1a4a8a", fg: "#fff" });
  b.register("warn", b.box("warn", [0.6, 0.6, 0.06], [2.9, 1.3, 7], b.mat("#e8c020")));
  b.sign("warn-text", ["落石注意"], [0.5, 0.4], [2.86, 1.3, 7], -Math.PI / 2, { bg: "#e8c020", fg: "#111" });
  b.lamp("cave-a", [0, 3.0, 5], "#8ac0ff", 0.5, 8, true);
  b.lamp("cave-b", [0, 3.0, 12], "#a0ffc0", 0.5, 8, true);
  b.lamp("cave-c", [0, 3.0, 19], "#ffd08a", 0.5, 8, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("guide", [0, 0, 22.5], { ...fig, cloth: "#1a3a6a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("crawler", [-2.1, 0, 10], { ...fig, cloth: "#2a2420", height: 0.8 }, false).rotation.y = Math.PI / 2;
  return {};
};
