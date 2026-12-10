import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** みかん山のモノレール終点小屋（x=-2.5〜2.5, z=0〜11）。モノレール車両 monorail、コンテナ container、発電機 hatsuden、ストーブ stove、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a4430");
  const wall = b.mat("#a89a70");
  const ceil = b.mat("#887a58");
  b.room("mm", [0, 0, 5.5], 5, 11, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#30281a"), { locked: true, interactive: false });
  b.register("monorail", b.box("monorail", [1.0, 0.7, 1.6], [-1.8, 0.4, 5], b.mat("#c8b830")));
  b.register("container", b.box("container", [0.8, 0.5, 0.6], [2.0, 0.25, 4], b.mat("#d89030")));
  b.register("hatsuden", b.box("hatsuden", [0.7, 0.6, 0.5], [2.1, 0.3, 8], b.mat("#386030")));
  b.register("stove", b.cylinder("stove", 0.3, 0.8, [-1.8, 0.4, 9], b.mat("#383838")));
  b.sign("mm-s", ["本日の収穫", "終了"], [0.8, 0.4], [0, 2.1, 10.9], Math.PI, { bg: "#d87820", fg: "#ffffff" });
  b.lamp("mm", [0, 2.3, 4], "#ffd8a0", 0.13, 6, true);
  b.lamp("mm", [0, 2.3, 8], "#ffc890", 0.11, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("nouka", [1.8, 0, 8], { ...fig, cloth: "#504838", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("jouno", [0, 0, 10.0], { ...fig, cloth: "#201810", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
