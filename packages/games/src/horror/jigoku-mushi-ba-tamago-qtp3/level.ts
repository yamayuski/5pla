import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 温泉街の共同地獄蒸し場（x=-3〜3, z=0〜12）。蒸籠 seiro, 卵籠 tamago, 湯気窓 yuge, 札 fuda, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8a80");
  const wall = b.mat("#9a9a90");
  const ceil = b.mat("#3a3a34");
  b.room("jm", [0, 0, 6.0], 6, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0a08"), { locked: true, interactive: false });
  b.register("seiro", b.box("seiro", [1.4, 0.8, 1.0], [-1.8, 0.4, 3.5], b.mat("#b0a088")));
  b.register("tamago", b.box("tamago", [0.5, 0.3, 0.5], [2.4, 0.9, 5], b.mat("#f0e8c0")));
  b.register("yuge", b.box("yuge", [0.9, 0.6, 0.05], [-2.9, 1.8, 7.5], b.mat("#b0c0c8")));
  b.register("fuda", b.box("fuda", [0.4, 0.3, 0.05], [2.9, 1.6, 9.5], b.mat("#e0d0a0")));
  b.sign("jm-s", ["蒸し場", "蒸し時間　十五分　卵・野菜"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#505040", fg: "#fff8e0" });
  b.lamp("jm", [0, 2.5999999999999996, 3.5999999999999996], "#fff8e0", 0.09, 6, true);
  b.lamp("jm", [0, 2.5999999999999996, 8.399999999999999], "#fff8e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("jigoku-hito", [1.6, 0, 9.4], { ...fig, cloth: "#e0dccc", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("jigoku-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
