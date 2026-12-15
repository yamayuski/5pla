import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 空き家の庭と勝手口（x=-4〜4, z=0〜12）。浄化槽の蓋 futa, 物干し竿 hoshi, 犬小屋 koya, 勝手口 exit-door, 雨どい amado。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5a48");
  const wall = b.mat("#2a3a30");
  const ceil = b.mat("#2a3028");
  b.room("hj", [0, 0, 6.0], 8, 12, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010201"), { locked: true, interactive: false });
  b.register("futa", b.box("futa", [0.8, 0.1, 0.8], [0, 0.05, 4], b.mat("#706860")));
  b.register("hoshi", b.box("hoshi", [2.4, 0.1, 0.1], [-2.5, 1.8, 7], b.mat("#a0a0a0")));
  b.register("koya", b.box("koya", [0.9, 0.8, 1.0], [3.0, 0.4, 6], b.mat("#705840")));
  b.register("amado", b.box("amado", [0.2, 3.0, 0.2], [-3.8, 1.5, 10], b.mat("#808888")));
  b.sign("hj-s", ["庭", "売家　立入禁止　（管理会社）"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#404838", fg: "#d8f0d8" });
  b.lamp("hj", [0, 3.8, 3.5999999999999996], "#a0c0b0", 0.09, 6, true);
  b.lamp("hj", [0, 3.8, 8.399999999999999], "#a0c0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hj-hito", [0.0, 0, 10.6], { ...fig, cloth: "#060806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hj-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
