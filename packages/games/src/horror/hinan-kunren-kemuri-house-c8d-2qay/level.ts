import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 防災センターの煙体験ハウス（x=-3〜3, z=0〜12）。誘導灯 yuudou, 壁のハンカチ入れ handk, 消火器 shouka, 避難経路図 keiro, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6a6a");
  const wall = b.mat("#808080");
  const ceil = b.mat("#303030");
  b.room("hk", [0, 0, 6.0], 6, 12, 2.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080808"), { locked: true, interactive: false });
  b.register("yuudou", b.box("yuudou", [0.6, 0.2, 0.1], [0, 1.9, 11.8], b.mat("#20d040")));
  b.register("handk", b.box("handk", [0.3, 0.3, 0.1], [-2.9, 1.2, 4], b.mat("#f0f0f0")));
  b.register("shouka", b.box("shouka", [0.25, 0.6, 0.25], [2.7, 0.3, 6], b.mat("#d02020")));
  b.register("keiro", b.box("keiro", [0.8, 0.6, 0.05], [2.9, 1.5, 9], b.mat("#e8f0e0")));
  b.sign("hk-s", ["煙ハウス", "訓練中　姿勢を低く　口を覆って"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#505050", fg: "#e8ffe8" });
  b.lamp("hk", [0, 2.0, 3.5999999999999996], "#f0f0f0", 0.09, 6, true);
  b.lamp("hk", [0, 2.0, 8.399999999999999], "#f0f0f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hk-hito", [0.0, 0, 9.0], { ...fig, cloth: "#101010", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hk-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
