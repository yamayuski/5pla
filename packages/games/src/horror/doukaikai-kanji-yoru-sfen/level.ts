import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ホテル宴会場の控え室兼会場（x=-3〜3, z=0〜12）。受付台 uketsuke, 名簿 meibo, 集合写真 shashin, 席次表 sekiji, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5a68");
  const wall = b.mat("#7a6a78");
  const ceil = b.mat("#2a222a");
  b.room("dk", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080608"), { locked: true, interactive: false });
  b.register("uketsuke", b.box("uketsuke", [1.4, 0.9, 0.6], [-1.8, 0.45, 3], b.mat("#b0a0a8")));
  b.register("meibo", b.box("meibo", [0.5, 0.04, 0.35], [-1.8, 0.92, 3], b.mat("#f0ece0")));
  b.register("shashin", b.box("shashin", [0.9, 0.7, 0.05], [2.9, 1.7, 6], b.mat("#c8b8a8")));
  b.register("sekiji", b.box("sekiji", [0.6, 0.8, 0.05], [-2.9, 1.5, 8.5], b.mat("#e8e0d0")));
  b.sign("dk-s", ["会場", "卒業二十周年　同窓会"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#443848", fg: "#fff0f8" });
  b.lamp("dk", [0, 2.8, 3.5999999999999996], "#f0d8e8", 0.09, 6, true);
  b.lamp("dk", [0, 2.8, 8.399999999999999], "#f0d8e8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("dokai-hito", [1.6, 0, 9.6], { ...fig, cloth: "#1c1420", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("dokai-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
