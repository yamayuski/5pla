import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 養鶏舎（x=-4〜4, z=0〜14）。産卵箱 nest-a / nest-b / nest-c（register）、卵かご basket（register）、
 * 選卵機 sorter（register）、出口 exit-door。人影 farmer は鶏舎の奥、hen は産卵箱の陰。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7a5a");
  const wall = b.mat("#b8a888");
  const ceil = b.mat("#6a5a40");
  b.room("keisha", [0, 0, 7.0], 8, 14, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#5a4a2a"), { locked: true, interactive: false });
  b.register("nest-a", b.box("nest-a", [1.2, 0.6, 0.8], [-3.2, 0.3, 4], b.mat("#c8b070")));
  b.register("nest-b", b.box("nest-b", [1.2, 0.6, 0.8], [-3.2, 0.3, 7], b.mat("#c8b070")));
  b.register("nest-c", b.box("nest-c", [1.2, 0.6, 0.8], [-3.2, 0.3, 10], b.mat("#c8b070")));
  b.register("basket", b.cylinder("basket", 0.3, 0.3, [0, 0.15, 3], b.mat("#8a6a3a")));
  b.register("sorter", b.box("sorter", [1.6, 1.2, 0.9], [3.0, 0.6, 9], b.mat("#8a9298")));
  b.sign("count", ["本日の卵", "十二個"], [0.8, 0.5], [3.95, 1.6, 5], -Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.lamp("keisha", [0, 2.6, 4], "#ffe0a0", 0.25, 8, true);
  b.lamp("keisha", [0, 2.6, 10], "#ffd890", 0.2, 8, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("farmer", [0, 0, 13.0], { ...fig, cloth: "#5a5a4a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hen", [-3.2, 0, 8.5], { ...fig, skin: "#e8e0d0", cloth: "#f0e8d8", height: 0.7 }, false).rotation.y = -Math.PI / 2;
  return {};
};
