import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 廃坑の見学坑道（x=-1.8〜1.8, z=0〜24 の細長い坑道）。カンテラ lamp-1〜3（register、壁際）、
 * トロッコ cart（register）、坑木 beam、出口の鉄格子 gate。人影 miner-1/2、deep は奥の闇。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a443c");
  const wall = b.mat("#5a5048");
  const ceil = b.mat("#3a342c");
  b.room("mine", [0, 0, 12], 3.6, 24, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3.6, 2.4, [0, 0.9, 2.0], wall);
  b.door("gate", [-0.45, 0, 0], 0.9, 2.0, 0, b.mat("#3a3a3a"), { locked: true, interactive: false });
  for (let i = 0; i < 3; i++) {
    b.register("lamp-" + (i + 1), b.cylinder("lamp-" + (i + 1), 0.3, 0.2, [i % 2 === 0 ? -1.7 : 1.7, 1.6, 6 + i * 6], b.mat("#c8a050"), { collide: false }));
  }
  b.register("cart", b.box("cart", [1.0, 0.6, 1.6], [0, 0.3, 9], b.mat("#5a4030")));
  for (let i = 0; i < 4; i++) {
    b.box("beam-" + i, [3.4, 0.25, 0.25], [0, 2.2, 4 + i * 5], b.mat("#6a4a2a"), { collide: false });
  }
  b.sign("memo", ["見学コース", "これより先　立入禁止（落盤の恐れ）"], [1.2, 0.5], [0, 1.4, 23.9], Math.PI, { bg: "#d03030", fg: "#fff" });
  b.sign("tag", ["入坑札　三枚", "出坑札　二枚"], [0.8, 0.4], [-1.75, 1.4, 3], Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.lamp("mine", [0, 2.2, 5], "#ffc070", 0.35, 6, true);
  b.lamp("mine", [0, 2.2, 12], "#ffb060", 0.3, 6, true);
  b.lamp("mine", [0, 2.2, 19], "#ffa050", 0.3, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("miner-1", [1.3, 0, 10.5], { ...fig, cloth: "#6a5a3a" }, false).rotation.y = -Math.PI / 2;
  b.figure("miner-2", [-1.3, 0, 15.5], { ...fig, cloth: "#4a4a4a" }, false).rotation.y = Math.PI / 2;
  b.figure("deep", [0, 0, 22.5], { ...fig, cloth: "#101010", height: 1.3 }, false).rotation.y = Math.PI;
  return {};
};
