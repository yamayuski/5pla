import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 劇場の大部屋楽屋（x=-3.5〜3.5, z=0〜11）。鏡 kagami, 衣装掛け isho, 台本 daihon, 化粧台のランプ keshou, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#483038");
  const wall = b.mat("#78505c");
  const ceil = b.mat("#583c48");
  b.room("gk", [0, 0, 5.5], 7, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#201018"), { locked: true, interactive: false });
  b.register("kagami", b.box("kagami", [3.0, 1.4, 0.05], [0, 1.5, 10.85], b.mat("#b8c8d0")));
  b.register("isho", b.box("isho", [1.6, 1.6, 0.4], [-3.0, 0.8, 5], b.mat("#8a2840")));
  b.register("daihon", b.box("daihon", [0.4, 0.05, 0.3], [2.0, 0.9, 4], b.mat("#e8e0d0")));
  b.register("keshou", b.box("keshou", [1.0, 0.1, 0.1], [2.4, 1.3, 7], b.mat("#f0d890")));
  b.sign("gk-s", ["千秋楽　おつかれさま", "忘れ物は　事務所へ"], [0.9, 0.5], [0, 2.3, 10.9], Math.PI, { bg: "#e8d0b0", fg: "#501830" });
  b.lamp("gk", [0, 2.5, 4], "#f8d8a8", 0.12, 7, true);
  b.lamp("gk", [0, 2.5, 8], "#f0d0a0", 0.1, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("joyu", [2.4, 0, 8.5], { ...fig, cloth: "#301820", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kagamionna", [0, 0, 10.0], { ...fig, cloth: "#100808", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
