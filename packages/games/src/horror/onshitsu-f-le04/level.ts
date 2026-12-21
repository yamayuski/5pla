import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 閉園後の大温室（x=-3〜3, z=0〜12）。食虫植物 shokuchu, 噴水 funsui, 蘭の鉢 ran, 温度計 ondo, 温室の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a6a44");
  const wall = b.mat("#304a2c");
  const ceil = b.mat("#0e1a0c");
  b.room("os", [0, 0, 6.0], 6, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000200"), { locked: true, interactive: false });
  b.register("shokuchu", b.box("shokuchu", [0.8, 0.8, 0.8], [-1.8, 0.4, 3.0], b.mat("#406030")));
  b.register("funsui", b.box("funsui", [1.4, 0.5, 1.4], [0.0, 0.25, 6.0], b.mat("#607060")));
  b.register("ran", b.box("ran", [0.5, 0.7, 0.5], [2.0, 0.35, 8.0], b.mat("#a06080")));
  b.register("ondo", b.box("ondo", [0.2, 0.6, 0.1], [-2.6, 1.3, 9.5], b.mat("#c0c0c0")));
  b.sign("os-s", ["温室", "霧が　濃くなった　場合は　外へ　出てください"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#0e1a0c", fg: "#d0ffc0" });
  b.lamp("os", [0, 3.1999999999999997, 3.5999999999999996], "#d0ffc0", 0.09, 6, true);
  b.lamp("os", [0, 3.1999999999999997, 8.399999999999999], "#d0ffc0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("os-hito", [0.0, 0, 10.4], { ...fig, cloth: "#030803", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("os-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
