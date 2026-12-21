import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 団地の階段室（x=-2〜2, z=0〜10）。拍子木 hyoushigi、掲示板 keiji、郵便受け ukebako、消火器 shouka、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#686660");
  const wall = b.mat("#888680");
  const ceil = b.mat("#504e48");
  b.room("bp", [0, 0, 5.0], 4, 10, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#1c1c18"), { locked: true, interactive: false });
  b.register("hyoushigi", b.box("hyoushigi", [0.4, 0.1, 0.1], [-1.5, 0.9, 3], b.mat("#c0a060")));
  b.register("keiji", b.box("keiji", [1.4, 1.0, 0.1], [0, 1.5, 9.8], b.mat("#d0c8a8")));
  b.register("ukebako", b.box("ukebako", [1.2, 1.0, 0.3], [1.7, 1.0, 5], b.mat("#707880")));
  b.register("shouka", b.box("shouka", [0.3, 0.6, 0.3], [-1.7, 0.3, 7], b.mat("#c02020")));
  b.sign("bp-s", ["階段室", "夜間パトロール実施中"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#2060a0", fg: "#ffffff" });
  b.lamp("bp", [0, 2.3, 3.0], "#e0e0c0", 0.09, 6, true);
  b.lamp("bp", [0, 2.3, 7.0], "#e0e0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("juunin", [1.2, 0, 8.6], { ...fig, cloth: "#605850", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("juunin2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
