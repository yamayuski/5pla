import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** オフィスビルの非常階段（x=-1.5〜1.5, z=0〜16）。階数表示 kaisuu, 消火器 shouka, 誘導灯 yuudou, 防火扉 bouka, 屋上扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a7a78");
  const wall = b.mat("#8a8a88");
  const ceil = b.mat("#3a3a38");
  b.room("hk", [0, 0, 8.0], 3, 16, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010101"), { locked: true, interactive: false });
  b.register("kaisuu", b.box("kaisuu", [0.5, 0.3, 0.1], [1.3, 1.8, 4], b.mat("#206020")));
  b.register("shouka", b.box("shouka", [0.3, 0.6, 0.3], [-1.2, 0.3, 7], b.mat("#c02020")));
  b.register("yuudou", b.box("yuudou", [0.6, 0.3, 0.1], [1.4, 2.4, 10], b.mat("#20a060")));
  b.register("bouka", b.box("bouka", [1.2, 2.0, 0.2], [0, 1.0, 12], b.mat("#707070")));
  b.sign("hk-s", ["非常階段", "点検記録　（使用中は　十階まで）"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#206040", fg: "#f0fff0" });
  b.lamp("hk", [0, 2.5999999999999996, 4.8], "#c0f0d0", 0.09, 6, true);
  b.lamp("hk", [0, 2.5999999999999996, 11.2], "#c0f0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hk-hito", [0.0, 0, 14.4], { ...fig, cloth: "#05080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hk-hito2", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
