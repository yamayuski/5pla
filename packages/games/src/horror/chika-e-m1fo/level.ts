import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 地下駐車場の通路と精算所（x=-3〜3, z=0〜12）。精算機 seisan, 柱の番号 hashira, 車止め kurumadome, 防犯ミラー mirror, 非常階段 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6a68");
  const wall = b.mat("#4a4a48");
  const ceil = b.mat("#18181a");
  b.room("cs", [0, 0, 6.0], 6, 12, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010101"), { locked: true, interactive: false });
  b.register("seisan", b.box("seisan", [0.6, 1.4, 0.5], [-2.5, 0.7, 2.4], b.mat("#7a8a9a")));
  b.register("hashira", b.box("hashira", [0.7, 2.6, 0.7], [2.0, 1.3, 4.6], b.mat("#7a7a78")));
  b.register("kurumadome", b.box("kurumadome", [1.6, 0.15, 0.3], [-0.5, 0.08, 6.8], b.mat("#d0c040")));
  b.register("mirror", b.box("mirror", [0.8, 0.8, 0.1], [2.8, 1.8, 9.0], b.mat("#a0b8c0")));
  b.sign("cs-s", ["駐車場", "B3　フロア　無断駐車　禁止"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#18181a", fg: "#d8e8d0" });
  b.lamp("cs", [0, 2.4, 3.5999999999999996], "#d8e8d0", 0.09, 6, true);
  b.lamp("cs", [0, 2.4, 8.399999999999999], "#d8e8d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("cs-hito", [0.0, 0, 10.4], { ...fig, cloth: "#040404", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("cs-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
