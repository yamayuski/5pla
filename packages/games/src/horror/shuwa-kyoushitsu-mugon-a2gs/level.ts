import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 公民館の手話教室（x=-3〜3, z=0〜10）。手本のパネル panel2、講師の机 koushi、ホワイトボード wb、窓の暗幕 maku、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#d0c8b0");
  const wall = b.mat("#eee8d0");
  const ceil = b.mat("#a8a088");
  b.room("sw", [0, 0, 5.0], 6, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#383428"), { locked: true, interactive: false });
  b.register("panel2", b.box("panel2", [1.0, 0.8, 0.05], [-2.8, 1.5, 3], b.mat("#f0f0e8")));
  b.register("koushi", b.box("koushi", [1.4, 0.8, 0.6], [1.0, 0.4, 7.8], b.mat("#907850")));
  b.register("wb", b.box("wb", [1.8, 1.0, 0.05], [2.9, 1.5, 5], b.mat("#f4f4f0")));
  b.register("maku", b.box("maku", [2.0, 2.2, 0.1], [-1.5, 1.1, 9.8], b.mat("#201820")));
  b.sign("sw-s", ["手話教室", "音を出さないでください"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#386040", fg: "#ffffff" });
  b.lamp("sw", [0, 2.5999999999999996, 3.0], "#fff8e0", 0.09, 6, true);
  b.lamp("sw", [0, 2.5999999999999996, 7.0], "#fff8e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("koushiA", [-2.0, 0, 7.0], { ...fig, cloth: "#d8d0c0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("koushiB", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
