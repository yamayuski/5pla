import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 小学校の体育倉庫と校庭脇（x=-2〜2, z=0〜10）。マット mat, 跳び箱 tobibako, 集合写真 shashin, ボールかご ball, 倉庫の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a7a68");
  const wall = b.mat("#4a4a3a");
  const ceil = b.mat("#06060a");
  b.room("hi", [0, 0, 5.0], 4, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000004"), { locked: true, interactive: false });
  b.register("mat", b.box("mat", [1.4, 0.4, 0.8], [-1.3, 0.2, 2.2], b.mat("#305a90")));
  b.register("tobibako", b.box("tobibako", [1.0, 0.9, 0.8], [1.4, 0.45, 4.2], b.mat("#8a5a30")));
  b.register("shashin", b.box("shashin", [1.0, 0.7, 0.1], [-1.8, 1.5, 6.2], b.mat("#e8e0d0")));
  b.register("ball", b.box("ball", [0.8, 0.8, 0.8], [1.4, 0.4, 8.0], b.mat("#a05030")));
  b.sign("hi-s", ["倉庫", "体育用具　整理中"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#06060a", fg: "#e0e0b0" });
  b.lamp("hi", [0, 2.5999999999999996, 3.0], "#e0e0b0", 0.09, 6, true);
  b.lamp("hi", [0, 2.5999999999999996, 7.0], "#e0e0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hi-hito", [0.0, 0, 8.6], { ...fig, cloth: "#020204", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hi-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
