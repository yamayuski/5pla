import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 博物館の収蔵庫（x=-3〜3, z=0〜11）。標本棚 hyouhon、ホルマリン瓶 bin2、骨格標本 kokkaku、棚卸し台帳 tanaoroshi、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6a58");
  const wall = b.mat("#8a8a74");
  const ceil = b.mat("#48483c");
  b.room("hs", [0, 0, 5.5], 6, 11, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#14140e"), { locked: true, interactive: false });
  b.register("hyouhon", b.box("hyouhon", [2.4, 2.0, 0.6], [-2.0, 1.0, 3.5], b.mat("#706048")));
  b.register("bin2", b.box("bin2", [0.3, 0.5, 0.3], [2.4, 1.1, 4], b.mat("#a0c0a0")));
  b.register("kokkaku", b.box("kokkaku", [0.8, 1.8, 1.2], [2.2, 0.9, 7], b.mat("#e0dcc8")));
  b.register("tanaoroshi", b.box("tanaoroshi", [0.4, 0.04, 0.3], [-2.5, 0.95, 8], b.mat("#e0d8c0")));
  b.sign("hs-s", ["収蔵庫", "標本に　触れないこと"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#608060", fg: "#ffffff" });
  b.lamp("hs", [0, 2.8, 3.3], "#d8e0b8", 0.09, 6, true);
  b.lamp("hs", [0, 2.8, 7.699999999999999], "#d8e0b8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kenkyuin2", [1.2, 0, 9.4], { ...fig, cloth: "#e0e0d0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kenkyuin3", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
