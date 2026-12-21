import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 接骨院のレントゲン室と廊下（x=-2〜2, z=0〜11）。シャウカステン syauka, 撮影台 satsuei, 鉛の防護衣 bougo, 現像棚 genzou, 出入口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a8b0a8");
  const wall = b.mat("#b8c0b8");
  const ceil = b.mat("#485048");
  b.room("sj", [0, 0, 5.5], 4, 11, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010201"), { locked: true, interactive: false });
  b.register("syauka", b.box("syauka", [1.0, 0.8, 0.1], [-1.9, 1.5, 3], b.mat("#e8f0f0")));
  b.register("satsuei", b.box("satsuei", [0.9, 0.7, 2.0], [1.2, 0.35, 5], b.mat("#a0a8a8")));
  b.register("bougo", b.box("bougo", [0.5, 1.4, 0.2], [-1.8, 0.9, 7.5], b.mat("#505860")));
  b.register("genzou", b.box("genzou", [0.6, 1.6, 0.5], [1.6, 0.8, 9.5], b.mat("#706860")));
  b.sign("sj-s", ["レントゲン室", "撮影中は　立入禁止　被曝注意"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#304038", fg: "#e0f0e8" });
  b.lamp("sj", [0, 2.5, 3.3], "#e0f0e8", 0.09, 6, true);
  b.lamp("sj", [0, 2.5, 7.699999999999999], "#e0f0e8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sj-hito", [0.0, 0, 9.6], { ...fig, cloth: "#080a0a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sj-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
