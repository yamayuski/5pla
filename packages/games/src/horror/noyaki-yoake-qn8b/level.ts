import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 野焼き前の草原と、番小屋（x=-3〜3, z=0〜12）。火打ち道具 hiuchi, 防火帯の地図 chizu, 水の樽 taru, 野焼き番の笠 kasa, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a3c28");
  const wall = b.mat("#5c4c34");
  const ceil = b.mat("#241c10");
  b.room("ny", [0, 0, 6.0], 6, 12, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0604"), { locked: true, interactive: false });
  b.register("hiuchi", b.box("hiuchi", [0.4, 0.2, 0.3], [-2.4, 0.95, 3], b.mat("#505050")));
  b.register("chizu", b.box("chizu", [0.5, 0.05, 0.4], [2.5, 0.95, 5], b.mat("#d8d0b0")));
  b.register("taru", b.box("taru", [0.7, 0.9, 0.7], [-2.4, 0.45, 7.5], b.mat("#706048")));
  b.register("kasa", b.box("kasa", [0.5, 0.1, 0.5], [2.5, 1.5, 9.5], b.mat("#c0a860")));
  b.sign("ny-s", ["番小屋", "野焼き　火入れ　午前五時"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#402810", fg: "#ffe0b0" });
  b.lamp("ny", [0, 2.4, 3.5999999999999996], "#ff9040", 0.09, 6, true);
  b.lamp("ny", [0, 2.4, 8.399999999999999], "#ff9040", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("noyaki-hito", [1.6, 0, 9.8], { ...fig, cloth: "#181008", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("noyaki-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
