import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古墳の発掘現場と仮設テント（x=-3〜3, z=0〜12）。石室の蓋 gaigi, 出土品の箱 hako5, 測量ポール pole, 土嚢 donou, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a4a30");
  const wall = b.mat("#7a6a48");
  const ceil = b.mat("#3a3020");
  b.room("kh", [0, 0, 6.0], 6, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0804"), { locked: true, interactive: false });
  b.register("gaigi", b.box("gaigi", [1.6, 0.3, 1.0], [-1.8, 0.15, 5], b.mat("#8a8a80")));
  b.register("hako5", b.box("hako5", [0.8, 0.4, 0.6], [2.4, 0.2, 4], b.mat("#a08a60")));
  b.register("pole", b.box("pole", [0.08, 2.0, 0.08], [-2.7, 1.0, 8], b.mat("#d04030")));
  b.register("donou", b.box("donou", [1.0, 0.5, 0.6], [2.2, 0.25, 8.5], b.mat("#9a8a60")));
  b.sign("kh-s", ["発掘現場", "調査中　立入禁止"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#8a6a20", fg: "#ffffff" });
  b.lamp("kh", [0, 3.0, 3.5999999999999996], "#ffe0a0", 0.09, 6, true);
  b.lamp("kh", [0, 3.0, 8.399999999999999], "#ffe0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shisha", [-1.6, 0, 9.6], { ...fig, cloth: "#5a5040", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shisha2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
