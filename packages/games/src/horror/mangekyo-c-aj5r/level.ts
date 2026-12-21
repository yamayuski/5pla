import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 自宅の和室と縁側（x=-2〜2, z=0〜9）。万華鏡 manga, 文机 tsukue, 雨戸 amado, 柱時計 tokei, 廊下の襖 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a6a4a");
  const wall = b.mat("#6a4a30");
  const ceil = b.mat("#2a1c10");
  b.room("mk", [0, 0, 4.5], 4, 9, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020100"), { locked: true, interactive: false });
  b.register("manga", b.box("manga", [0.15, 0.15, 0.5], [-1.2, 0.9, 2.8], b.mat("#c0a040")));
  b.register("tsukue", b.box("tsukue", [1.2, 0.7, 0.6], [-1.2, 0.35, 3.0], b.mat("#4a2a18")));
  b.register("amado", b.box("amado", [1.4, 2.0, 0.1], [1.0, 1.0, 8.8], b.mat("#3a2a1a")));
  b.register("tokei", b.box("tokei", [0.4, 1.2, 0.3], [1.7, 0.6, 6.0], b.mat("#5a3a20")));
  b.sign("mk-s", ["和室", "覗いたら　ひとつ　数える"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#2a1c10", fg: "#ffd0a0" });
  b.lamp("mk", [0, 2.3, 2.6999999999999997], "#ffd0a0", 0.09, 6, true);
  b.lamp("mk", [0, 2.3, 6.3], "#ffd0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("mk-hito", [0.0, 0, 7.6], { ...fig, cloth: "#060302", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("mk-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
