import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 雑居ビル3階のオフィス（x=-3〜3, z=0〜11）。鉢植え hachi, 席 seki, コピー機 copy, 給湯室 kyuto, 非常階段 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b8b8b0");
  const wall = b.mat("#989890");
  const ceil = b.mat("#0c100c");
  b.room("sb", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000200"), { locked: true, interactive: false });
  b.register("hachi", b.box("hachi", [0.6, 1.2, 0.6], [-2.4, 0.6, 2.2], b.mat("#2a6a3a")));
  b.register("seki", b.box("seki", [1.4, 0.8, 0.7], [1.8, 0.4, 4.2], b.mat("#808078")));
  b.register("copy", b.box("copy", [1.0, 1.0, 0.7], [-2.2, 0.5, 6.2], b.mat("#a0a0a0")));
  b.register("kyuto", b.box("kyuto", [0.8, 1.6, 0.5], [2.2, 0.8, 8.4], b.mat("#c0c0b0")));
  b.sign("sb-s", ["オフィス", "観葉植物の水やり　当番表　今週：　あなた"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#0c100c", fg: "#d8f0d8" });
  b.lamp("sb", [0, 2.5999999999999996, 3.3], "#d8f0d8", 0.09, 6, true);
  b.lamp("sb", [0, 2.5999999999999996, 7.699999999999999], "#d8f0d8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sb-hito", [0.0, 0, 9.4], { ...fig, cloth: "#010201", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sb-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
