import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 待合室（x=-3〜3, z=0〜10）。座卓 takuj, 湯沸かし yuwakashi, 芳名帳 houmei, 掛け時計 tokei, 廊下の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a09888");
  const wall = b.mat("#b0a898");
  const ceil = b.mat("#605848");
  b.room("ks", [0, 0, 5.0], 6, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030303"), { locked: true, interactive: false });
  b.register("takuj", b.box("takuj", [1.6, 0.4, 0.8], [-1.0, 0.2, 3.0], b.mat("#604030")));
  b.register("yuwakashi", b.box("yuwakashi", [0.5, 0.6, 0.4], [2.5, 0.3, 4.5], b.mat("#b0b0b0")));
  b.register("houmei", b.box("houmei", [0.6, 0.1, 0.4], [-2.2, 0.9, 6.0], b.mat("#e0e0d0")));
  b.register("tokei", b.box("tokei", [0.5, 0.5, 0.05], [2.9, 2.2, 8.0], b.mat("#303030")));
  b.sign("ks-s", ["待合", "お骨上げまで　しばらく　お待ちください"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#303030", fg: "#e0e0e0" });
  b.lamp("ks", [0, 2.5999999999999996, 3.0], "#f0e8d8", 0.09, 6, true);
  b.lamp("ks", [0, 2.5999999999999996, 7.0], "#f0e8d8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ks-hito", [0.0, 0, 8.4], { ...fig, cloth: "#08080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ks-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
