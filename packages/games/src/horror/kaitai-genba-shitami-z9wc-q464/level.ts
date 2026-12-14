import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 解体中のアパートの二階と仮設階段（x=-3〜3, z=0〜13）。壁の残骸 kabe, 養生シート sheet, 重機のキー key, 表札 hyousatsu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5a58");
  const wall = b.mat("#6a6a68");
  const ceil = b.mat("#222220");
  b.room("kg", [0, 0, 6.5], 6, 13, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060606"), { locked: true, interactive: false });
  b.register("kabe", b.box("kabe", [1.2, 2.2, 0.2], [-1.6, 1.1, 3.5], b.mat("#a0a098")));
  b.register("sheet", b.box("sheet", [0.1, 1.8, 1.4], [2.9, 1.0, 5.5], b.mat("#4070a0")));
  b.register("key", b.box("key", [0.15, 0.05, 0.1], [-2.4, 0.9, 9], b.mat("#c0a020")));
  b.register("hyousatsu", b.box("hyousatsu", [0.4, 0.15, 0.05], [2.5, 1.4, 10.8], b.mat("#d0c8b0")));
  b.sign("kg-s", ["仮設事務所", "解体進捗　六十パーセント"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#303030", fg: "#f0f0e8" });
  b.lamp("kg", [0, 2.5999999999999996, 3.9], "#d8d8d0", 0.09, 6, true);
  b.lamp("kg", [0, 2.5999999999999996, 9.1], "#d8d8d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kaitai-hito", [1.7, 0, 10.4], { ...fig, cloth: "#101010", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kaitai-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
