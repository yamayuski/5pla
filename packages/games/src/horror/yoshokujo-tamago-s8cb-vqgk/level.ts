import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 大規模鶏舎（x=-3〜3, z=0〜14）。卵の籠 tamago, 給餌器 kyuji, 選別機 senbetsu, 温度計 ondo, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6048");
  const wall = b.mat("#7a7050");
  const ceil = b.mat("#241e10");
  b.room("yk", [0, 0, 7.0], 6, 14, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080604"), { locked: true, interactive: false });
  b.register("tamago", b.box("tamago", [0.6, 0.3, 0.4], [-2.2, 0.9, 3.5], b.mat("#e8d8b0")));
  b.register("kyuji", b.box("kyuji", [0.4, 0.3, 2.0], [2.5, 0.5, 6], b.mat("#808080")));
  b.register("senbetsu", b.box("senbetsu", [1.2, 1.0, 0.8], [-2.0, 0.5, 9], b.mat("#a0a8a0")));
  b.register("ondo", b.box("ondo", [0.2, 0.4, 0.05], [2.9, 1.5, 11], b.mat("#e0e0d0")));
  b.sign("yk-s", ["事務室", "本日の集卵　五千二百"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#403818", fg: "#fff4b8" });
  b.lamp("yk", [0, 2.8, 4.2], "#ffe8a0", 0.09, 6, true);
  b.lamp("yk", [0, 2.8, 9.799999999999999], "#ffe8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("keisha-hito", [-1.7, 0, 11.4], { ...fig, cloth: "#18140a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("keisha-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
