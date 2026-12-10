import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 製材所の作業場（x=-3.5〜3.5, z=0〜12）。丸鋸 marunoko, 原木の山 genboku, 電源盤 dengen, 木屑の山 kikuzu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#584430");
  const wall = b.mat("#806c4c");
  const ceil = b.mat("#645038");
  b.room("sz", [0, 0, 6.0], 7, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#2c2014"), { locked: true, interactive: false });
  b.register("marunoko", b.cylinder("marunoko", 0.6, 0.05, [-2.5, 1.0, 5], b.mat("#b8b8b8")));
  b.register("genboku", b.cylinder("genboku", 0.5, 3.0, [2.8, 0.5, 6], b.mat("#6a4a28")));
  b.register("dengen", b.box("dengen", [0.6, 1.0, 0.3], [-3.2, 1.2, 3], b.mat("#586058")));
  b.register("kikuzu", b.box("kikuzu", [1.6, 0.8, 1.6], [1.8, 0.4, 9], b.mat("#d8b878")));
  b.sign("sz-s", ["手を　入れるな", "電源　確認"], [0.9, 0.5], [0, 2.4, 11.9], Math.PI, { bg: "#d8a020", fg: "#101010" });
  b.lamp("sz", [0, 2.8, 4], "#f0e0c0", 0.14, 7, true);
  b.lamp("sz", [0, 2.8, 9], "#e8d8b8", 0.12, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kikori", [2.4, 0, 9.5], { ...fig, cloth: "#2c2418", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("noko", [0, 0, 10.8], { ...fig, cloth: "#100c08", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
