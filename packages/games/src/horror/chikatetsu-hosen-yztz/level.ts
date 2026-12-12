import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 地下鉄の保線通路（x=-3〜3, z=0〜18）。継ぎ目検査票 tsugime, 非常電話 hijo, 待避所 taihi, 信号機 shingo, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#40464c");
  const wall = b.mat("#5a6068");
  const ceil = b.mat("#202428");
  b.room("ch", [0, 0, 9.0], 6, 18, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#04060a"), { locked: true, interactive: false });
  b.register("tsugime", b.box("tsugime", [0.5, 0.05, 0.4], [-2.6, 0.95, 3], b.mat("#e0e0d0")));
  b.register("hijo", b.box("hijo", [0.4, 0.6, 0.3], [2.7, 1.3, 6], b.mat("#c02020")));
  b.register("taihi", b.box("taihi", [1.2, 2.0, 0.6], [-2.4, 1.0, 10], b.mat("#303438")));
  b.register("shingo", b.box("shingo", [0.3, 0.8, 0.3], [2.7, 2.2, 14], b.mat("#406040")));
  b.sign("ch-s", ["保線通路", "最終列車　通過済"], [0.9, 0.45], [0, 2.3, 17.9], Math.PI, { bg: "#282c30", fg: "#f0f0d0" });
  b.lamp("ch", [0, 3.4, 5.3999999999999995], "#e0d8a0", 0.09, 6, true);
  b.lamp("ch", [0, 3.4, 12.6], "#e0d8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hosen-kage", [1.7, 0, 15.5], { ...fig, cloth: "#101014", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hosen-kage2", [0, 0, 17.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
