import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古い住宅の和室と押入れ（x=-2.5〜2.5, z=0〜9）。押入れ oshiire, 雑巾バケツ bakets, 古い箪笥 tansu, 障子 shouji, 廊下の襖 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a89878");
  const wall = b.mat("#b8a888");
  const ceil = b.mat("#6a5a40");
  b.room("os", [0, 0, 4.5], 5, 9, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050403"), { locked: true, interactive: false });
  b.register("oshiire", b.box("oshiire", [2.0, 2.0, 0.6], [-0.5, 1.0, 8.6], b.mat("#8a7a58")));
  b.register("bakets", b.box("bakets", [0.4, 0.3, 0.4], [1.6, 0.15, 3], b.mat("#4a7aa0")));
  b.register("tansu", b.box("tansu", [0.8, 1.6, 0.5], [-2.1, 0.8, 5], b.mat("#5a3a20")));
  b.register("shouji", b.box("shouji", [1.4, 1.6, 0.05], [2.4, 1.0, 6], b.mat("#e8e0c8")));
  b.sign("os-s", ["和室", "大掃除中　（年内に　全部屋）"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#705838", fg: "#fff0c8" });
  b.lamp("os", [0, 2.1999999999999997, 2.6999999999999997], "#f8e8b8", 0.09, 6, true);
  b.lamp("os", [0, 2.1999999999999997, 6.3], "#f8e8b8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("os-hito", [-0.5, 0, 7.8], { ...fig, cloth: "#0c0a06", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("os-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
