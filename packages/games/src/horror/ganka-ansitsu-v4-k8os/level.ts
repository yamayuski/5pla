import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 眼科の暗室と廊下（x=-2〜2, z=0〜9）。検査機 kensa, ボタン botan, 視力表 shiryoku, 椅子 isu, 診察室の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a4048");
  const wall = b.mat("#2a3038");
  const ceil = b.mat("#4a5058");
  b.room("ga", [0, 0, 4.5], 4, 9, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010102"), { locked: true, interactive: false });
  b.register("kensa", b.box("kensa", [1.0, 1.2, 0.8], [-1.2, 0.6, 3], b.mat("#707880")));
  b.register("botan", b.box("botan", [0.2, 0.1, 0.2], [0.3, 0.85, 3.2], b.mat("#c02020")));
  b.register("shiryoku", b.box("shiryoku", [0.6, 0.8, 0.05], [1.9, 1.5, 6], b.mat("#f0f0f0")));
  b.register("isu", b.box("isu", [0.5, 0.5, 0.5], [1.3, 0.25, 4.5], b.mat("#303840")));
  b.sign("ga-s", ["暗室", "検査中　光る点が　見えたら　押す"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#204060", fg: "#e0f0ff" });
  b.lamp("ga", [0, 2.3, 2.6999999999999997], "#80c0ff", 0.09, 6, true);
  b.lamp("ga", [0, 2.3, 6.3], "#80c0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ga-hito", [0.0, 0, 7.6], { ...fig, cloth: "#02020a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ga-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
