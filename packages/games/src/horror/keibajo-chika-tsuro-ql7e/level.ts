import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 競馬場の地下馬道（x=-3〜3, z=0〜13）。着順掲示板 kakujun、馬房の柵 saku、馬券の屑箱 bakenn、装鞍所の扉 sooan、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a4034");
  const wall = b.mat("#6a5e4a");
  const ceil = b.mat("#2a2218");
  b.room("kj", [0, 0, 6.5], 6, 13, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0c0a06"), { locked: true, interactive: false });
  b.register("kakujun", b.box("kakujun", [1.2, 0.8, 0.1], [-2.7, 1.8, 3], b.mat("#101010")));
  b.register("saku", b.box("saku", [0.1, 1.2, 3.0], [2.8, 0.6, 5.5], b.mat("#908070")));
  b.register("bakenn", b.box("bakenn", [0.5, 0.6, 0.5], [-2.4, 0.3, 8], b.mat("#506050")));
  b.register("sooan", b.box("sooan", [1.0, 2.0, 0.1], [2.0, 1.0, 10.5], b.mat("#705030")));
  b.sign("kj-s", ["地下馬道", "関係者以外立入禁止"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#e0b020", fg: "#202020" });
  b.lamp("kj", [0, 2.8, 3.9], "#e0c880", 0.09, 6, true);
  b.lamp("kj", [0, 2.8, 9.1], "#e0c880", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kishu", [-1.5, 0, 10.8], { ...fig, cloth: "#a02040", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kishu2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
