import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古い養蚕農家の蚕室（x=-3〜3, z=0〜12）。蚕棚 kodana, 桑籠 kuwakago, 温度計 ondo, 繭 mayu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6650");
  const wall = b.mat("#7a7660");
  const ceil = b.mat("#2a281c");
  b.room("yk", [0, 0, 6.0], 6, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080806"), { locked: true, interactive: false });
  b.register("kodana", b.box("kodana", [0.8, 1.8, 2.0], [-2.4, 0.9, 4], b.mat("#807050")));
  b.register("kuwakago", b.box("kuwakago", [0.6, 0.5, 0.5], [2.4, 0.25, 5], b.mat("#907848")));
  b.register("ondo", b.box("ondo", [0.1, 0.4, 0.05], [2.8, 1.4, 8], b.mat("#d8d0c0")));
  b.register("mayu", b.box("mayu", [0.5, 0.3, 0.4], [-2.3, 0.9, 9.5], b.mat("#f8f4e8")));
  b.sign("yk-s", ["蚕室", "桑の葉　夜食の時刻"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#3e3a28", fg: "#f8f4d8" });
  b.lamp("yk", [0, 2.5999999999999996, 3.5999999999999996], "#f0ecc0", 0.09, 6, true);
  b.lamp("yk", [0, 2.5999999999999996, 8.399999999999999], "#f0ecc0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yousan-onna", [1.6, 0, 9.4], { ...fig, cloth: "#e8e4d4", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yousan-onna2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
