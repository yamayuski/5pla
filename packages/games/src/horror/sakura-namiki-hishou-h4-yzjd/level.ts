import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 公園の桜並木の遊歩道（x=-3〜3, z=0〜16）。桜の木 sakura, ベンチ bench, 電飾の制御盤 seigyo, 屋台のテント tent, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#2a3040");
  const wall = b.mat("#3a4050");
  const ceil = b.mat("#1a2030");
  b.room("sh2", [0, 0, 8.0], 6, 16, 6.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 6.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010204"), { locked: true, interactive: false });
  b.register("sakura", b.box("sakura", [0.6, 4.0, 0.6], [-2.2, 2.0, 4], b.mat("#4a3a30")));
  b.register("bench", b.box("bench", [1.4, 0.5, 0.5], [2.4, 0.25, 7], b.mat("#6a5a40")));
  b.register("seigyo", b.box("seigyo", [0.5, 0.8, 0.3], [-2.6, 0.4, 10], b.mat("#505860")));
  b.register("tent", b.box("tent", [1.6, 1.6, 1.2], [2.2, 0.8, 13], b.mat("#d8d0c0")));
  b.sign("sh2-s", ["並木道", "夜間ライトアップ　期間中　（花見の　宴会は　ご遠慮ください）"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#303850", fg: "#ffc8e0" });
  b.lamp("sh2", [0, 5.8, 4.8], "#ffb0d0", 0.09, 6, true);
  b.lamp("sh2", [0, 5.8, 11.2], "#ffb0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sh2-hito", [0.0, 0, 14.6], { ...fig, cloth: "#080810", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sh2-hito2", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
