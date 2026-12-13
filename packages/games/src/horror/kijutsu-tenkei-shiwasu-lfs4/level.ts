import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古い団地の非常階段（x=-3〜3, z=0〜12）。階数表示 kaisu, 靴 kutsu, 消火器 shoukaki, 手すり tesuri, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5a58");
  const wall = b.mat("#6a6a68");
  const ceil = b.mat("#22222a");
  b.room("ht", [0, 0, 6.0], 6, 12, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#06060a"), { locked: true, interactive: false });
  b.register("kaisu", b.box("kaisu", [0.5, 0.3, 0.05], [-2.9, 2.0, 3], b.mat("#d04040")));
  b.register("kutsu", b.box("kutsu", [0.3, 0.1, 0.15], [-1.6, 0.05, 5], b.mat("#605040")));
  b.register("shoukaki", b.box("shoukaki", [0.25, 0.6, 0.25], [2.6, 0.3, 7], b.mat("#c03030")));
  b.register("tesuri", b.box("tesuri", [0.1, 0.1, 4.0], [2.9, 1.0, 9], b.mat("#808080")));
  b.sign("ht-s", ["階段室", "非常口　避難経路"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#2c3038", fg: "#e8f0ff" });
  b.lamp("ht", [0, 2.4, 3.5999999999999996], "#d0d8e0", 0.09, 6, true);
  b.lamp("ht", [0, 2.4, 8.399999999999999], "#d0d8e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kaidan-hito", [1.6, 0, 9.6], { ...fig, cloth: "#0e0e14", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kaidan-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
