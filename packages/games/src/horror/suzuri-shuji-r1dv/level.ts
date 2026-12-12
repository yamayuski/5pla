import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 書道教室（x=-3〜3, z=0〜12）。文机 fuzukue, 硯 suzuri1, 半紙の束 hanshi, 掛け軸 kakejiku, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#605848");
  const wall = b.mat("#786c58");
  const ceil = b.mat("#30281c");
  b.room("sj", [0, 0, 6.0], 6, 12, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0806"), { locked: true, interactive: false });
  b.register("fuzukue", b.box("fuzukue", [1.2, 0.7, 0.6], [-2.0, 0.35, 3], b.mat("#4a3020")));
  b.register("suzuri1", b.box("suzuri1", [0.3, 0.1, 0.2], [-2.0, 0.75, 3], b.mat("#181818")));
  b.register("hanshi", b.box("hanshi", [0.5, 0.3, 0.7], [2.4, 0.15, 6], b.mat("#e8e4d8")));
  b.register("kakejiku", b.box("kakejiku", [0.8, 1.2, 0.05], [2.8, 1.6, 9], b.mat("#c8b888")));
  b.sign("sj-s", ["書道教室", "本日の課題　「帰」"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#504030", fg: "#f8f0d8" });
  b.lamp("sj", [0, 2.5, 3.5999999999999996], "#f0e0b8", 0.09, 6, true);
  b.lamp("sj", [0, 2.5, 8.399999999999999], "#f0e0b8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("fude-hito", [-1.7, 0, 9.4], { ...fig, cloth: "#101010", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("fude-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
