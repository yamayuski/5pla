import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 藍染の染め場（x=-3〜3, z=0〜12）。藍甕 kame, 干し場の布 nuno, 染め棒 bou2, 染め見本 mihon, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#38485a");
  const wall = b.mat("#4c5e70");
  const ceil = b.mat("#1a2430");
  b.room("az", [0, 0, 6.0], 6, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#04060c"), { locked: true, interactive: false });
  b.register("kame", b.box("kame", [1.2, 0.9, 1.2], [-1.6, 0.45, 3.5], b.mat("#203858")));
  b.register("nuno", b.box("nuno", [2.0, 1.6, 0.1], [1.6, 1.4, 5.5], b.mat("#2c4878")));
  b.register("bou2", b.box("bou2", [0.1, 1.4, 0.1], [-2.6, 0.7, 8], b.mat("#907848")));
  b.register("mihon", b.box("mihon", [0.4, 0.3, 0.03], [2.7, 1.4, 9.5], b.mat("#4060a0")));
  b.sign("az-s", ["染め場", "藍　建て　十三日目"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#203050", fg: "#e0ecff" });
  b.lamp("az", [0, 2.5999999999999996, 3.5999999999999996], "#a0c0f0", 0.09, 6, true);
  b.lamp("az", [0, 2.5999999999999996, 8.399999999999999], "#a0c0f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("aizome-hito", [1.6, 0, 9.6], { ...fig, cloth: "#101828", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("aizome-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
