import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 住宅街の児童公園の遊具広場（x=-3〜3, z=0〜14）。滑り台 suberidai, ブランコ buranko, 砂場 sunaba, 時計 tokei, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a4a3a");
  const wall = b.mat("#4a5a44");
  const ceil = b.mat("#121a12");
  b.room("kk", [0, 0, 7.0], 6, 14, 6.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 6.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040604"), { locked: true, interactive: false });
  b.register("suberidai", b.box("suberidai", [1.0, 2.4, 3.0], [-1.6, 1.2, 4.5], b.mat("#d0a020")));
  b.register("buranko", b.box("buranko", [0.6, 0.1, 0.3], [2.2, 0.4, 6.5], b.mat("#404040")));
  b.register("sunaba", b.box("sunaba", [1.6, 0.12, 1.6], [-2.0, 0.06, 10], b.mat("#c8b888")));
  b.register("tokei", b.box("tokei", [0.4, 0.4, 0.08], [2.8, 1.8, 11.5], b.mat("#e8e8d8")));
  b.sign("kk-s", ["公園の掲示板", "夜間の立入　禁止"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#243424", fg: "#e0ffd8" });
  b.lamp("kk", [0, 5.8, 4.2], "#b8d8b0", 0.09, 6, true);
  b.lamp("kk", [0, 5.8, 9.799999999999999], "#b8d8b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("koen-hito", [1.7, 0, 11.6], { ...fig, cloth: "#0c140c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("koen-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
