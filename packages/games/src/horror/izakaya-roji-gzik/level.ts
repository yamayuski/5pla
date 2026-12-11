import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 祭の夜の路地（x=-2〜2, z=0〜14）。提灯 chochin2、玄関戸 genkan、郵便受け yubin2、井戸 ido、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3c2c24");
  const wall = b.mat("#5c4638");
  const ceil = b.mat("#241810");
  b.room("ir", [0, 0, 7.0], 4, 14, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0604"), { locked: true, interactive: false });
  b.register("chochin2", b.box("chochin2", [0.4, 0.5, 0.4], [-1.7, 2.0, 3], b.mat("#e06020")));
  b.register("genkan", b.box("genkan", [1.0, 2.0, 0.1], [1.9, 1.0, 6], b.mat("#604830")));
  b.register("yubin2", b.box("yubin2", [0.3, 0.3, 0.2], [-1.9, 1.2, 8], b.mat("#a08060")));
  b.register("ido", b.box("ido", [0.8, 0.6, 0.8], [1.4, 0.3, 11], b.mat("#706860")));
  b.sign("ir-s", ["路地", "祭　本日のみ"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#e06020", fg: "#ffffff" });
  b.lamp("ir", [0, 2.8, 4.2], "#ff8040", 0.09, 6, true);
  b.lamp("ir", [0, 2.8, 9.799999999999999], "#ff8040", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kamuro", [0.0, 0, 11.6], { ...fig, cloth: "#a02020", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kamuro2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
