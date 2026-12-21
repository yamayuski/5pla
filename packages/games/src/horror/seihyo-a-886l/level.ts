import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 製氷工場の冷凍庫と搬出通路（x=-2〜2, z=0〜11）。氷柱の列 hyochu, 温度計 ondo, 切断機 setsudan, 防寒着のフック hook, 搬出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a0c0d0");
  const wall = b.mat("#7090a0");
  const ceil = b.mat("#102028");
  b.room("sh", [0, 0, 5.5], 4, 11, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010408"), { locked: true, interactive: false });
  b.register("hyochu", b.box("hyochu", [1.0, 1.8, 0.6], [-1.4, 0.9, 2.8], b.mat("#c8e8f4")));
  b.register("ondo", b.box("ondo", [0.5, 0.5, 0.1], [1.9, 1.5, 4.6], b.mat("#203040")));
  b.register("setsudan", b.box("setsudan", [1.2, 1.0, 1.0], [-1.3, 0.5, 6.6], b.mat("#707880")));
  b.register("hook", b.box("hook", [1.0, 1.4, 0.2], [1.8, 0.9, 8.6], b.mat("#4a5a6a")));
  b.sign("sh-s", ["冷凍庫", "庫内　マイナス二十五度　長時間の作業禁止"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#102028", fg: "#d8f4ff" });
  b.lamp("sh", [0, 2.8, 3.3], "#d8f4ff", 0.09, 6, true);
  b.lamp("sh", [0, 2.8, 7.699999999999999], "#d8f4ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sh-hito", [0.0, 0, 9.6], { ...fig, cloth: "#02050a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sh-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
