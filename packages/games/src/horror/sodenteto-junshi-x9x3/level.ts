import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 巡視路（x=-4〜4, z=0〜28 の細い尾根道）。鉄塔 tower-0〜2（足元の柱）、番号札 tag-1〜3（sign）、
 * 点検箱 box-a/b（register）、出口の柵戸 exit-door。人影 ahead は前方の鉄塔の下、behind は後方。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a4a34");
  const wall = b.mat("#1a2218");
  const ceil = b.mat("#06080e");
  b.room("ridge", [0, 0, 14], 8, 28, 5.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 5.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#5a5a5a"), { locked: true, interactive: false });
  for (let i = 0; i < 3; i++) {
    b.box("tower-" + i, [1.2, 4.6, 1.2], [i % 2 === 0 ? -2.2 : 2.2, 2.3, 8 + i * 8], b.mat("#8a8a92"));
    b.sign("tag-" + (i + 1), ["鉄塔 No." + (i + 1)], [0.6, 0.3], [i % 2 === 0 ? -1.55 : 1.55, 1.6, 8 + i * 8], i % 2 === 0 ? Math.PI / 2 : -Math.PI / 2, { bg: "#e8c020", fg: "#111" });
  }
  b.register("box-a", b.box("box-a", [0.5, 0.6, 0.3], [-1.6, 0.3, 9], b.mat("#5a6a7a")));
  b.register("box-b", b.box("box-b", [0.5, 0.6, 0.3], [1.6, 0.3, 17], b.mat("#5a6a7a")));
  b.sign("warn", ["高圧　危険", "鉄塔に　登るな"], [1.4, 0.5], [-3.95, 1.8, 4], Math.PI / 2, { bg: "#e8c020", fg: "#c02020" });
  b.lamp("ridge", [0, 4.8, 8], "#c0d0ff", 0.4, 10, true);
  b.lamp("ridge", [0, 4.8, 16], "#c0d0ff", 0.35, 10, true);
  b.lamp("ridge", [0, 4.8, 24], "#c0d0ff", 0.3, 10, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ahead", [0, 0, 24.5], { ...fig, cloth: "#c8c820", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("behind", [0, 0, 3], { ...fig, cloth: "#101014", height: 1.15 }, false).rotation.y = 0;
  return {};
};
