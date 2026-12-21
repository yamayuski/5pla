import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 商店街の時計修理工房（x=-2〜2, z=0〜10）。振り子時計 furiko, 作業台 sagyodai, 懐中時計 kaichu, 部品棚 buhin, 勝手口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a08868");
  const wall = b.mat("#7a6448");
  const ceil = b.mat("#100a06");
  b.room("tk", [0, 0, 5.0], 4, 10, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("furiko", b.box("furiko", [0.6, 2.2, 0.4], [-1.6, 1.1, 2.4], b.mat("#5a3a1a")));
  b.register("sagyodai", b.box("sagyodai", [1.6, 0.9, 0.8], [1.2, 0.45, 4.4], b.mat("#6a4a2a")));
  b.register("kaichu", b.box("kaichu", [0.2, 0.05, 0.2], [1.2, 0.95, 4.4], b.mat("#d0b040")));
  b.register("buhin", b.box("buhin", [0.6, 1.8, 1.4], [-1.6, 0.9, 6.8], b.mat("#4a3a2a")));
  b.sign("tk-s", ["工房", "修理　承ります　預かり　期限　厳守"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#100a06", fg: "#ffe0a8" });
  b.lamp("tk", [0, 2.8, 3.0], "#ffe0a8", 0.09, 6, true);
  b.lamp("tk", [0, 2.8, 7.0], "#ffe0a8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tk-hito", [0.0, 0, 8.4], { ...fig, cloth: "#030100", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tk-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
