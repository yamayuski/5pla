import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 給水塔の内部らせん階段室（x=-3〜3, z=0〜12）。水位計 gauge、バルブ valve、点検口 hatch、記録板 logboard、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a4040");
  const wall = b.mat("#5a6460");
  const ceil = b.mat("#2a3030");
  b.room("tower", [0, 0, 6.0], 6, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#304038"), { locked: true, interactive: false });
  b.register("gauge", b.box("gauge", [0.5, 0.5, 0.1], [-2.9, 1.4, 4], b.mat("#d0d0c0")));
  b.register("valve", b.cylinder("valve", 0.25, 0.3, [2.6, 1.0, 6], b.mat("#a02020")));
  b.register("hatch", b.box("hatch", [1.0, 0.1, 1.0], [0, 0.05, 8.5], b.mat("#404848")));
  b.register("logboard", b.box("logboard", [0.8, 0.6, 0.05], [0, 1.7, 11.9], b.mat("#c8c0a0")));
  b.sign("level", ["水位", "１００％"], [0.8, 0.4], [-2.95, 2.2, 8], Math.PI / 2, { bg: "#081820", fg: "#60c0ff" });
  b.lamp("tower", [0, 3.3, 3], "#b0d0c0", 0.2, 8, true);
  b.lamp("tower", [0, 3.3, 9], "#a0c0b0", 0.18, 8, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("worker", [2, 0, 10], { ...fig, cloth: "#405040", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("water", [0, 0, 11.2], { ...fig, cloth: "#080808", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
