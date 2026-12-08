import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 古い蚕室（x=-3〜3, z=0〜11）。蚕棚 rack-1〜3（左右・奥）、段数掲示 tier。入口 exit-door。
 * 人影 weaver（棚の間）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5040");
  const wall = b.mat("#7a7058");
  const ceil = b.mat("#4a4030");
  b.room("silk", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#4a3e2c"), { locked: true, interactive: false });
  for (let i = 0; i < 3; i++) {
    b.register("rack-" + (i + 1), b.box("rack-" + (i + 1), [0.6, 2.2, 3], [i === 1 ? 0 : (i === 0 ? -2.3 : 2.3), 1.1, 4 + i * 2], b.mat("#8a7a5a")));
  }
  b.sign("tier", ["蚕棚 五段", "桑葉の補給 ―― 夜間"], [1.2, 0.5], [-2.95, 1.6, 3], -Math.PI / 2, { bg: "#f0e8c8", fg: "#222" });
  b.sign("tier2", ["蚕棚 六段", "桑葉の補給 ―― 夜間"], [1.2, 0.5], [-2.95, 1.6, 3], -Math.PI / 2, { bg: "#f0e8c8", fg: "#a02020" });
  b.sign("rule", ["蚕室内では静かに", "音を立てると蚕が驚きます"], [1.2, 0.5], [0, 2.2, 10.95], 0, { bg: "#f4f0e0", fg: "#a02020" });
  b.lamp("sk", [0, 2.6, 3], "#ffe0a0", 0.4, 8, true);
  b.lamp("sk", [0, 2.6, 8], "#ffe0a0", 0.4, 8, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("weaver", [0, 0, 9.6], { ...fig, cloth: "#e0dccc", hair: "#e0dccc", longHair: true }, false).rotation.y = Math.PI;
  return {};
};
