import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 崖下の発掘テント（x=-3〜3, z=0〜12）。化石層 kasekiso, 刷毛 hake, ランタン lantern, 発掘図 hakkutsuzu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#70684c");
  const wall = b.mat("#80785c");
  const ceil = b.mat("#2e2a1c");
  b.room("kh", [0, 0, 6.0], 6, 12, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0804"), { locked: true, interactive: false });
  b.register("kasekiso", b.box("kasekiso", [1.6, 0.5, 0.8], [-1.6, 0.25, 3.5], b.mat("#9a8a68")));
  b.register("hake", b.box("hake", [0.1, 0.1, 0.4], [2.4, 0.9, 5], b.mat("#a08060")));
  b.register("lantern", b.box("lantern", [0.3, 0.4, 0.3], [-2.5, 0.2, 8], b.mat("#d0a040")));
  b.register("hakkutsuzu", b.box("hakkutsuzu", [0.6, 0.03, 0.45], [2.4, 0.9, 9.5], b.mat("#e0d8b8")));
  b.sign("kh-s", ["発掘テント", "第三層　夜間保全"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#4a3e24", fg: "#fff4d0" });
  b.lamp("kh", [0, 2.4, 3.5999999999999996], "#ffe0a0", 0.09, 6, true);
  b.lamp("kh", [0, 2.4, 8.399999999999999], "#ffe0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kaseki-hone", [1.6, 0, 9.4], { ...fig, cloth: "#1c180c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kaseki-hone2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
