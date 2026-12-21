import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 猟師小屋（x=-3〜3, z=0〜11）。罠箱 wanabako, 毛皮 kegawa, 猟銃棚 juudana, 地図 chizu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a4034");
  const wall = b.mat("#605444");
  const ceil = b.mat("#281e14");
  b.room("rs", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080604"), { locked: true, interactive: false });
  b.register("wanabako", b.box("wanabako", [0.8, 0.5, 0.6], [-2.3, 0.25, 3], b.mat("#585858")));
  b.register("kegawa", b.box("kegawa", [0.1, 1.2, 0.8], [2.8, 1.4, 4.5], b.mat("#6a4830")));
  b.register("juudana", b.box("juudana", [0.3, 1.2, 1.0], [-2.7, 0.9, 7], b.mat("#403020")));
  b.register("chizu", b.box("chizu", [0.9, 0.7, 0.05], [2.4, 1.5, 8.5], b.mat("#d8d0a8")));
  b.sign("rs-s", ["猟師小屋", "罠　七か所"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#503c28", fg: "#ffe8c8" });
  b.lamp("rs", [0, 2.4, 3.3], "#ffc890", 0.09, 6, true);
  b.lamp("rs", [0, 2.4, 7.699999999999999], "#ffc890", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kemono-hito", [1.7, 0, 8.4], { ...fig, cloth: "#302418", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kemono-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
