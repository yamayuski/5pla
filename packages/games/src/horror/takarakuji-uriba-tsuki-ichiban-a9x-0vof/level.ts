import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 閉店後の宝くじ売り場の小さなブース（x=-2〜2, z=0〜8）。当選番号の掲示 bangou, 窓口 madoguchi, 抽選機 chusen, くじの束 kuji, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a0a8a0");
  const wall = b.mat("#b8c0b8");
  const ceil = b.mat("#808880");
  b.room("tk2", [0, 0, 4.0], 4, 8, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080a08"), { locked: true, interactive: false });
  b.register("bangou", b.box("bangou", [1.0, 0.6, 0.05], [0, 1.6, 7.8], b.mat("#101830")));
  b.register("madoguchi", b.box("madoguchi", [1.2, 0.8, 0.1], [0, 0.9, 1.5], b.mat("#a8c0d0")));
  b.register("chusen", b.box("chusen", [0.5, 0.6, 0.5], [-1.5, 0.3, 4], b.mat("#c0b040")));
  b.register("kuji", b.box("kuji", [0.4, 0.05, 0.3], [1.4, 0.85, 5], b.mat("#f0e0a0")));
  b.sign("tk2-s", ["売り場", "本日の　当選番号"], [0.9, 0.45], [0, 2.3, 7.9], Math.PI, { bg: "#808880", fg: "#fff8d0" });
  b.lamp("tk2", [0, 2.1999999999999997, 2.4], "#fff8d0", 0.09, 6, true);
  b.lamp("tk2", [0, 2.1999999999999997, 5.6], "#fff8d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tk2-hito", [0.0, 0, 3.0], { ...fig, cloth: "#101410", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tk2-hito2", [0, 0, 7.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
