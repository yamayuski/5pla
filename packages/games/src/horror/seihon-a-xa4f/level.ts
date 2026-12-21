import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 小さな製本工房の作業場（x=-2〜2, z=0〜10）。綴じ機 tojiki, 断裁機 dansai, 紙束 kamitaba, 背表紙の棚 haidana, 搬出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a8987a");
  const wall = b.mat("#7a6a50");
  const ceil = b.mat("#22190e");
  b.room("sh", [0, 0, 5.0], 4, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020201"), { locked: true, interactive: false });
  b.register("tojiki", b.box("tojiki", [1.0, 1.0, 0.7], [-1.3, 0.5, 2.4], b.mat("#4a5a6a")));
  b.register("dansai", b.box("dansai", [1.0, 1.2, 0.8], [1.3, 0.6, 4.4], b.mat("#6a6a6a")));
  b.register("kamitaba", b.box("kamitaba", [0.8, 0.6, 0.6], [-1.4, 0.3, 6.4], b.mat("#e8e4d0")));
  b.register("haidana", b.box("haidana", [0.4, 2.0, 1.6], [1.7, 1.0, 8.2], b.mat("#6a4a2a")));
  b.sign("sh-s", ["作業場", "断裁機の使用時は　両手で　ボタンを"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#22190e", fg: "#ffe4b0" });
  b.lamp("sh", [0, 2.5999999999999996, 3.0], "#ffe4b0", 0.09, 6, true);
  b.lamp("sh", [0, 2.5999999999999996, 7.0], "#ffe4b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sh-hito", [0.0, 0, 8.6], { ...fig, cloth: "#050403", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sh-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
