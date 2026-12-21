import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夕闇の麦畑のあぜ道と納屋（x=-3〜3, z=0〜13）。案山子 kakashi, 麦束 mugitaba, 鎌 kama, 井戸 ido, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a6a30");
  const wall = b.mat("#8a7a3c");
  const ceil = b.mat("#2c2610");
  b.room("mw", [0, 0, 6.5], 6, 13, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080704"), { locked: true, interactive: false });
  b.register("kakashi", b.box("kakashi", [0.3, 1.6, 0.2], [-2.3, 0.8, 3], b.mat("#a08040")));
  b.register("mugitaba", b.box("mugitaba", [1.0, 0.8, 0.8], [2.2, 0.4, 5], b.mat("#d8b840")));
  b.register("kama", b.box("kama", [0.4, 0.05, 0.1], [-2.5, 1.0, 8], b.mat("#909090")));
  b.register("ido", b.box("ido", [0.8, 0.7, 0.8], [2.2, 0.35, 10], b.mat("#707068")));
  b.sign("mw-s", ["納屋", "麦帽子　貸出　十二個"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#483c18", fg: "#fff0b8" });
  b.lamp("mw", [0, 3.0, 3.9], "#ffd070", 0.09, 6, true);
  b.lamp("mw", [0, 3.0, 9.1], "#ffd070", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("mugi-hito", [1.6, 0, 9.8], { ...fig, cloth: "#1c1608", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("mugi-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
