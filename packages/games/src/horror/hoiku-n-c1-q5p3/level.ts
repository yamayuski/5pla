import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古民家の階段と二階廊下（x=-2〜2, z=0〜13）。ベビーベッド bed, 階段 kaidan, 襖 fusuma, 子守唄のオルゴール orugoru, 玄関の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#605040");
  const wall = b.mat("#706050");
  const ceil = b.mat("#2c2018");
  b.room("hn", [0, 0, 6.5], 4, 13, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("bed", b.box("bed", [0.8, 0.6, 1.2], [-1.4, 0.3, 3], b.mat("#d0c0a0")));
  b.register("kaidan", b.box("kaidan", [1.0, 0.4, 1.4], [1.0, 0.2, 5.5], b.mat("#604830")));
  b.register("fusuma", b.box("fusuma", [0.1, 2.0, 1.2], [-1.95, 1.0, 8], b.mat("#d8d0b8")));
  b.register("orugoru", b.box("orugoru", [0.3, 0.3, 0.3], [1.6, 0.8, 10], b.mat("#a08040")));
  b.sign("hn-s", ["二階の廊下", "赤ん坊は　一人にしない"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#403020", fg: "#f8e8c0" });
  b.lamp("hn", [0, 2.4, 3.9], "#f0d8b0", 0.09, 6, true);
  b.lamp("hn", [0, 2.4, 9.1], "#f0d8b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hn-hito", [0.0, 0, 11.4], { ...fig, cloth: "#050403", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hn-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
