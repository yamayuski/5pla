import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 水族館の大水槽裏の点検通路（x=-2〜2, z=0〜12）。餌の冷凍庫 reito, 水質の計器 keiki, 長靴の棚 nagagutsu, 水槽の覗き窓 mado, 関係者口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a6a7a");
  const wall = b.mat("#264a58");
  const ceil = b.mat("#0c1c24");
  b.room("sz", [0, 0, 6.0], 4, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010608"), { locked: true, interactive: false });
  b.register("reito", b.box("reito", [1.0, 1.2, 0.7], [-1.4, 0.6, 2.8], b.mat("#c0d0d8")));
  b.register("keiki", b.box("keiki", [0.7, 0.8, 0.15], [1.9, 1.5, 5.0], b.mat("#203028")));
  b.register("nagagutsu", b.box("nagagutsu", [1.0, 1.2, 0.4], [-1.6, 0.6, 7.2], b.mat("#406040")));
  b.register("mado", b.box("mado", [1.4, 1.0, 0.1], [0.0, 1.5, 10.2], b.mat("#2a6a8a")));
  b.sign("sz-s", ["バックヤード", "関係者以外　立入禁止　水深六メートル"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#0c1c24", fg: "#80e0f0" });
  b.lamp("sz", [0, 2.5999999999999996, 3.5999999999999996], "#80e0f0", 0.09, 6, true);
  b.lamp("sz", [0, 2.5999999999999996, 8.399999999999999], "#80e0f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sz-hito", [0.0, 0, 9.6], { ...fig, cloth: "#020608", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sz-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
