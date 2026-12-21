import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 住宅の子ども部屋（x=-2.5〜2.5, z=0〜8）。二段ベッド bed, おもちゃ箱 omocha, 豆電球 mame, 壁の絵 e, 部屋の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b8a8c0");
  const wall = b.mat("#c8b8d0");
  const ceil = b.mat("#6a5a78");
  b.room("ft", [0, 0, 4.0], 5, 8, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050408"), { locked: true, interactive: false });
  b.register("bed", b.box("bed", [1.0, 1.6, 2.0], [-1.5, 0.8, 5], b.mat("#8a6a4a")));
  b.register("omocha", b.box("omocha", [0.8, 0.4, 0.5], [1.6, 0.2, 3], b.mat("#c04040")));
  b.register("mame", b.box("mame", [0.15, 0.15, 0.15], [2.2, 1.2, 6], b.mat("#f0c060")));
  b.register("e", b.box("e", [0.8, 0.6, 0.04], [0, 1.5, 7.9], b.mat("#e8d8b0")));
  b.sign("ft-s", ["子ども部屋", "おやすみ　（ふたりとも）"], [0.9, 0.45], [0, 2.3, 7.9], Math.PI, { bg: "#705880", fg: "#fff0f8" });
  b.lamp("ft", [0, 2.1999999999999997, 2.4], "#ffe8f4", 0.09, 6, true);
  b.lamp("ft", [0, 2.1999999999999997, 5.6], "#ffe8f4", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ft-hito", [-1.5, 0, 6.8], { ...fig, cloth: "#0c0810", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ft-hito2", [0, 0, 7.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
