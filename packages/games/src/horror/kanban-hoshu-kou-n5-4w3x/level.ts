import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ビル屋上の広告看板の裏側（x=-3〜3, z=0〜11）。看板の裏骨組み honekumi, 照明 shomei, 作業台 sagyo, ブレーカー breaker, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#303440");
  const wall = b.mat("#404450");
  const ceil = b.mat("#181c24");
  b.room("kb", [0, 0, 5.5], 6, 11, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010204"), { locked: true, interactive: false });
  b.register("honekumi", b.box("honekumi", [3.0, 2.4, 0.2], [0, 1.2, 2.6], b.mat("#505860")));
  b.register("shomei", b.box("shomei", [0.5, 0.4, 0.5], [-2.4, 2.0, 5], b.mat("#fff0d0")));
  b.register("sagyo", b.box("sagyo", [1.2, 0.8, 0.8], [2.4, 0.4, 6.5], b.mat("#806040")));
  b.register("breaker", b.box("breaker", [0.6, 0.8, 0.3], [-2.5, 0.9, 9], b.mat("#707880")));
  b.sign("kb-s", ["屋上", "広告看板　保守中　（強風時は　作業中止）"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#202430", fg: "#ffe0f0" });
  b.lamp("kb", [0, 3.1999999999999997, 3.3], "#ffd0e0", 0.09, 6, true);
  b.lamp("kb", [0, 3.1999999999999997, 7.699999999999999], "#ffd0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kb-hito", [0.0, 0, 9.6], { ...fig, cloth: "#04040a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kb-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
