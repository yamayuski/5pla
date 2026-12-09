import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 山林の測量現場（x=-6〜6, z=0〜16）。測量機 transit（register）、杭 stake-a / stake-b / stake-c（register）、
 * 仮設テント tent、出口 exit-door（林道の柵）。人影 surveyor は杭の列の奥、extra は入口寄り。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a4a30");
  const wall = b.mat("#101a10");
  const ceil = b.mat("#04060a");
  b.room("sanrin", [0, 0, 8.0], 12, 16, 5.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 12, 5.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#5a4a2a"), { locked: true, interactive: false });
  b.register("transit", b.cylinder("transit", 0.15, 1.4, [-3.5, 0.7, 3], b.mat("#d0a020")));
  b.register("stake-a", b.cylinder("stake-a", 0.05, 0.9, [-2.0, 0.45, 6], b.mat("#e8e0c0")));
  b.register("stake-b", b.cylinder("stake-b", 0.05, 0.9, [1.0, 0.45, 9], b.mat("#e8e0c0")));
  b.register("stake-c", b.cylinder("stake-c", 0.05, 0.9, [3.0, 0.45, 12], b.mat("#e8e0c0")));
  b.box("tent", [2.4, 1.8, 2.0], [4.5, 0.9, 3.5], b.mat("#6a7a5a"));
  b.sign("board", ["測量範囲", "杭　十二本"], [1.2, 0.6], [-5.95, 1.6, 8], Math.PI / 2, { bg: "#f0e8c8", fg: "#222" });
  b.lamp("sanrin", [-3.5, 2.2, 3], "#ffe0a0", 0.3, 8, true);
  b.lamp("sanrin", [2, 2.5, 10], "#f0d890", 0.2, 9, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("surveyor", [0, 0, 14.5], { ...fig, cloth: "#c06020", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("extra", [-1.5, 0, 3.2], { ...fig, cloth: "#101010", height: 1.15 }, false);
  return {};
};
