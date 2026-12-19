import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 住宅街の無人交番と裏手の路地（x=-2〜2, z=0〜10）。来訪者ノート note, 机 tsukue, 電話 denwa, 地図 chizu, 裏口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#606a70");
  const wall = b.mat("#4a545a");
  const ceil = b.mat("#1a2024");
  b.room("kb", [0, 0, 5.0], 4, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010203"), { locked: true, interactive: false });
  b.register("note", b.box("note", [0.4, 0.1, 0.3], [-1.0, 0.8, 3.0], b.mat("#d0d0c0")));
  b.register("tsukue", b.box("tsukue", [1.4, 0.7, 0.8], [0.0, 0.35, 4.2], b.mat("#5a4a3a")));
  b.register("denwa", b.box("denwa", [0.3, 0.2, 0.3], [1.2, 0.85, 6.0], b.mat("#202020")));
  b.register("chizu", b.box("chizu", [1.2, 1.0, 0.05], [1.9, 1.5, 8.0], b.mat("#a0b080")));
  b.sign("kb-s", ["交番", "ただいま　パトロール中　用のある方は　お電話を"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#1a2024", fg: "#e0f0ff" });
  b.lamp("kb", [0, 2.4, 3.0], "#e0f0ff", 0.09, 6, true);
  b.lamp("kb", [0, 2.4, 7.0], "#e0f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kb-hito", [0.0, 0, 8.4], { ...fig, cloth: "#050608", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kb-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
