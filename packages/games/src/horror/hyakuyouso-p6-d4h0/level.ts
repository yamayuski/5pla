import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 校庭の隅の観測場（x=-6〜6, z=0〜18）。百葉箱 hyakuyou, 雨量計 uryou, 風向計 kazamuki, 朝礼台 chourei, 校門 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5a48");
  const wall = b.mat("#5a6a58");
  const ceil = b.mat("#1a2a18");
  b.room("hy", [0, 0, 9.0], 12, 18, 7.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 12, 7.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010201"), { locked: true, interactive: false });
  b.register("hyakuyou", b.box("hyakuyou", [0.8, 1.2, 0.8], [0, 1.2, 6], b.mat("#e8e8e0")));
  b.register("uryou", b.box("uryou", [0.3, 0.8, 0.3], [-3.5, 0.4, 4], b.mat("#707880")));
  b.register("kazamuki", b.box("kazamuki", [0.1, 3.0, 0.1], [4, 1.5, 9], b.mat("#505050")));
  b.register("chourei", b.box("chourei", [2.0, 0.6, 1.2], [-4, 0.3, 12], b.mat("#908878")));
  b.sign("hy-s", ["校庭", "定時観測記録　（二十一時　気温　マイナス二度）"], [0.9, 0.45], [0, 2.3, 17.9], Math.PI, { bg: "#304050", fg: "#f0f8ff" });
  b.lamp("hy", [0, 6.8, 5.3999999999999995], "#b0c8e0", 0.09, 6, true);
  b.lamp("hy", [0, 6.8, 12.6], "#b0c8e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hy-hito", [0.0, 0, 16.4], { ...fig, cloth: "#05080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hy-hito2", [0, 0, 17.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
