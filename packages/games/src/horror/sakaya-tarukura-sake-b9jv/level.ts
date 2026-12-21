import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 造り酒屋の仕込み蔵（x=-3〜3, z=0〜13）。仕込みタンク tank, 櫂 kai, 酒母の桶 shubo, 杜氏の日誌 nisshi, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5a40");
  const wall = b.mat("#7a6a4c");
  const ceil = b.mat("#241c10");
  b.room("sy", [0, 0, 6.5], 6, 13, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060402"), { locked: true, interactive: false });
  b.register("tank", b.box("tank", [1.6, 2.0, 1.6], [-1.6, 1.0, 4], b.mat("#908878")));
  b.register("kai", b.box("kai", [0.1, 2.2, 0.1], [2.7, 1.1, 5.5], b.mat("#c8a868")));
  b.register("shubo", b.box("shubo", [0.8, 0.6, 0.8], [-2.2, 0.3, 9.5], b.mat("#a09070")));
  b.register("nisshi", b.box("nisshi", [0.35, 0.05, 0.25], [2.4, 0.9, 11], b.mat("#d8d0b0")));
  b.sign("sy-s", ["仕込み蔵", "仕込み　三号タンク"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#382c18", fg: "#fff0c8" });
  b.lamp("sy", [0, 3.8, 3.9], "#ffe8b0", 0.09, 6, true);
  b.lamp("sy", [0, 3.8, 9.1], "#ffe8b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sake-hito", [1.6, 0, 10.8], { ...fig, cloth: "#14100a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sake-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
