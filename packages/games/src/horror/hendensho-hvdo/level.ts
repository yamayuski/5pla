import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 変電所の構内（x=-5〜5, z=0〜18 の屋外フェンス内）。変圧器 trans-1〜3（箱）、
 * 点検札 tag-1〜3、制御盤 panel、出口のフェンス戸 gate。人影 worker は変圧器の陰、tall は奥。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const ground = b.mat("#5a5a58");
  const wall = b.mat("#6a6e72");
  b.room("yard", [0, 0, 9], 10, 18, 3.2, { floor: ground, wall, ceiling: b.mat("#080a14") }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 10, 3.2, [0, 1.2, 2.1], wall);
  b.door("gate", [-0.6, 0, 0], 1.2, 2.1, 0, b.mat("#7a7a30"), { locked: true, interactive: false });
  for (let i = 0; i < 3; i++) {
    const x = -3 + i * 3;
    b.register("trans-" + (i + 1), b.box("trans-" + (i + 1), [2.0, 2.4, 1.6], [x, 1.2, 8 + (i % 2) * 3], b.mat("#8a9298")));
    b.sign("tag-" + (i + 1), ["点検済", "署名　" + (i + 1)], [0.5, 0.3], [x, 1.4, 8 + (i % 2) * 3 - 0.85], Math.PI, { bg: "#f4f0d8", fg: "#222" });
  }
  b.register("panel", b.box("panel", [1.0, 1.6, 0.4], [4.2, 0.8, 3], b.mat("#4a5a4a")));
  b.sign("danger", ["高電圧　危険", "立入禁止"], [1.0, 0.5], [0, 1.8, 17.9], Math.PI, { bg: "#d8c020", fg: "#a00" });
  b.lamp("yard", [0, 3.0, 5], "#e8f0ff", 0.4, 10, true);
  b.lamp("yard", [0, 3.0, 12], "#e8f0ff", 0.4, 10, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("worker", [-3, 0, 10.2], { ...fig, cloth: "#c8c8c0" }, false).rotation.y = Math.PI;
  b.figure("tall", [0, 0, 16.5], { ...fig, cloth: "#101010", height: 1.4 }, false).rotation.y = Math.PI;
  return {};
};
