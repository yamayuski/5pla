import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 養鶏場の鶏舎（x=-3〜3, z=0〜13）。ケージ cage1, 集卵ベルト beruto, 餌箱 esabako, 温度計 ondokei, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#686450");
  const wall = b.mat("#807a60");
  const ceil = b.mat("#34301e");
  b.room("yh", [0, 0, 6.5], 6, 13, 2.9, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.9, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0a06"), { locked: true, interactive: false });
  b.register("cage1", b.box("cage1", [0.5, 1.2, 3.0], [-2.7, 0.6, 5], b.mat("#808078")));
  b.register("beruto", b.box("beruto", [0.5, 0.2, 6.0], [2.5, 0.9, 6], b.mat("#a0a098")));
  b.register("esabako", b.box("esabako", [0.8, 0.4, 0.5], [-1.5, 0.2, 10], b.mat("#706048")));
  b.register("ondokei", b.box("ondokei", [0.2, 0.3, 0.05], [2.8, 1.6, 3], b.mat("#d8d8c8")));
  b.sign("yh-s", ["鶏舎", "卵　回収　四時半"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#504830", fg: "#fff8d0" });
  b.lamp("yh", [0, 2.6999999999999997, 3.9], "#fff0b0", 0.09, 6, true);
  b.lamp("yh", [0, 2.6999999999999997, 9.1], "#fff0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tori-hito", [1.7, 0, 10.8], { ...fig, cloth: "#d0c8a8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tori-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
