import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 団地の公園（x=-6〜6, z=0〜14）。砂場 sand（中央）、穴 hole-1〜3（砂場の上の暗い円）、
 * 街灯 lamp、時計 clock。出口の門 gate。人影 child は滑り台の陰、mother は奥。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const ground = b.mat("#5a5a48");
  const wall = b.mat("#3a3a38");
  b.room("park", [0, 0, 7], 12, 14, 3.0, { floor: ground, wall, ceiling: b.mat("#0a0a18") }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 12, 3.0, [0, 1.2, 2.1], wall);
  b.door("gate", [-0.6, 0, 0], 1.2, 2.1, 0, b.mat("#5a6a5a"), { locked: true, interactive: false });
  b.box("sand", [4, 0.15, 4], [0, 0.07, 7], b.mat("#b8a878"), { collide: false });
  for (let i = 0; i < 3; i++) {
    b.register("hole-" + (i + 1), b.cylinder("hole-" + (i + 1), 0.05, 0.7, [-1.2 + i * 1.2, 0.17, 7 + (i % 2) * 0.8], b.mat("#050505"), { collide: false }));
  }
  b.box("slide", [0.8, 1.6, 2.4], [4.5, 0.8, 4], b.mat("#c8442a"));
  b.sign("clock", ["午後五時　帰りましょう"], [1.0, 0.3], [0, 2.4, 13.9], Math.PI, { bg: "#f0f0e0", fg: "#222" });
  b.sign("rule", ["砂場で穴を掘らない", "夜間立入禁止"], [1.0, 0.4], [-5.95, 1.5, 6], Math.PI / 2, { bg: "#d03030", fg: "#fff" });
  b.lamp("park", [0, 2.8, 4], "#ffe8b0", 0.5, 10, true);
  b.lamp("park", [0, 2.8, 10], "#ffe8b0", 0.5, 10, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("child", [4.5, 0, 6], { ...fig, cloth: "#c8a030", height: 0.7 }, false).rotation.y = Math.PI / 2;
  b.figure("mother", [0, 0, 13], { ...fig, cloth: "#403040", longHair: true }, false).rotation.y = Math.PI;
  return {};
};
