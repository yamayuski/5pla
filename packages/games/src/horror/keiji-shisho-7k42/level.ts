import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 雑居ビルの屋上の機械室（x=-2.5〜2.5, z=0〜10）。貯水槽 chosui、塩素測定器 ensoki、点検記録 kiroku5、ハシゴ hashigo、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#585a58");
  const wall = b.mat("#787a78");
  const ceil = b.mat("#3c3e3c");
  b.room("kc", [0, 0, 5.0], 5, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#121412"), { locked: true, interactive: false });
  b.register("chosui", b.box("chosui", [2.2, 1.6, 1.8], [0, 0.8, 6], b.mat("#708088")));
  b.register("ensoki", b.box("ensoki", [0.4, 0.3, 0.3], [-2.0, 1.0, 3], b.mat("#a0b8a0")));
  b.register("kiroku5", b.box("kiroku5", [0.5, 0.04, 0.4], [1.8, 0.95, 3], b.mat("#e8e0c8")));
  b.register("hashigo", b.box("hashigo", [0.3, 2.0, 0.1], [2.3, 1.0, 7.5], b.mat("#909090")));
  b.sign("kc-s", ["機械室", "貯水槽　年一回清掃"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#306080", fg: "#ffffff" });
  b.lamp("kc", [0, 2.4, 3.0], "#d8e0d8", 0.09, 6, true);
  b.lamp("kc", [0, 2.4, 7.0], "#d8e0d8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kouji-in", [-1.8, 0, 8.6], { ...fig, cloth: "#404848", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kouji-in2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
