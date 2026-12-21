import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ボウリング場の事務室兼ピット前（x=-2.5〜2.5, z=0〜10）。スコア表示機 score5、ボール返却口 henkyaku、ピン bpin、レーン奥の窓 lane9、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a2a40");
  const wall = b.mat("#5a4468");
  const ceil = b.mat("#2a2030");
  b.room("bw", [0, 0, 5.0], 5, 10, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#120c18"), { locked: true, interactive: false });
  b.register("score5", b.box("score5", [1.2, 0.7, 0.2], [0, 1.9, 9.7], b.mat("#102040")));
  b.register("henkyaku", b.box("henkyaku", [0.9, 0.7, 0.6], [-1.8, 0.35, 5], b.mat("#803040")));
  b.register("bpin", b.cylinder("bpin", 0.12, 0.8, [1.8, 0.4, 6], b.mat("#f0f0f0")));
  b.register("lane9", b.box("lane9", [1.6, 0.9, 0.05], [1.4, 1.4, 9.85], b.mat("#203040")));
  b.sign("bw-s", ["LANE 7", "プレイ中"], [0.7, 0.35], [-1.4, 2.2, 9.9], Math.PI, { bg: "#c02080", fg: "#ffe8f8" });
  b.lamp("bw", [0, 2.5, 3], "#d0a0f0", 0.1, 5, true);
  b.lamp("bw", [0, 2.5, 7], "#a0c0ff", 0.08, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("pinboy", [-1.8, 0, 8.6], { ...fig, cloth: "#402040", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("pinman", [0, 0, 9.2], { ...fig, cloth: "#100818", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
