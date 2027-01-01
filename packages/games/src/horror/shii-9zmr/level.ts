import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜間保育室の細長い部屋（x=-2.5〜2.5, z=0〜13）。ベビーベッド bed, 連絡帳棚 tana, 時計 tokei, 絵本 ehon, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b0a090");
  const wall = b.mat("#8a7a6a");
  const ceil = b.mat("#1a1410");
  b.room("sh", [0, 0, 6.5], 5, 13, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020100"), { locked: true, interactive: false });
  b.register("bed", b.box("bed", [1.0, 0.6, 1.6], [-1.6, 0.3, 4.0], b.mat("#d8c8a8")));
  b.register("tana", b.box("tana", [0.8, 1.4, 0.4], [2.2, 0.7, 6.5], b.mat("#9a7a5a")));
  b.register("tokei", b.box("tokei", [0.5, 0.5, 0.08], [0.0, 2.0, 12.8], b.mat("#eeeeee")));
  b.register("ehon", b.box("ehon", [0.4, 0.05, 0.3], [1.4, 0.4, 9.5], b.mat("#c04040")));
  b.sign("sh-s", ["保育室", "しーっ　おやすみ中"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#1a1410", fg: "#ffe0b0" });
  b.lamp("sh", [0, 2.4, 3.9], "#ffe0b0", 0.09, 6, true);
  b.lamp("sh", [0, 2.4, 9.1], "#ffe0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sh-hito", [0.0, 0, 11.6], { ...fig, cloth: "#060403", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sh-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
