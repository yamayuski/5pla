import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 民宿の居間の、掘りごたつ（x=-3〜3, z=0〜11）。掘りごたつ kotatsu2, 宿帳 yadochou, 蜜柑の籠 mikan, 柱時計 tokei, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a6040");
  const wall = b.mat("#907450");
  const ceil = b.mat("#34281a");
  b.room("hg2", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0806"), { locked: true, interactive: false });
  b.register("kotatsu2", b.box("kotatsu2", [1.6, 0.4, 1.6], [-1.4, 0.2, 3.5], b.mat("#8a6a40")));
  b.register("yadochou", b.box("yadochou", [0.4, 0.05, 0.3], [2.5, 0.95, 5], b.mat("#d8d0b0")));
  b.register("mikan", b.box("mikan", [0.5, 0.3, 0.5], [-2.5, 0.95, 7.5], b.mat("#e08020")));
  b.register("tokei", b.box("tokei", [0.5, 1.2, 0.3], [2.7, 1.0, 9], b.mat("#604020")));
  b.sign("hg2-s", ["居間", "民宿　居間　宿泊客　あなた一人"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#503820", fg: "#ffe8c0" });
  b.lamp("hg2", [0, 2.4, 3.3], "#ffc878", 0.09, 6, true);
  b.lamp("hg2", [0, 2.4, 7.699999999999999], "#ffc878", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hori-obaa", [1.6, 0, 8.6], { ...fig, cloth: "#d8c8b8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hori-obaa2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
