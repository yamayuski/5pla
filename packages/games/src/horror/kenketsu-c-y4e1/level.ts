import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 駅ビルの献血ルーム（x=-3〜3, z=0〜12）。受付 uketsuke, 問診ブース monshin, ベッド bed, 冷蔵保管庫 reizo, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#e0dcd8");
  const wall = b.mat("#c8c4c0");
  const ceil = b.mat("#6a6460");
  b.room("kt", [0, 0, 6.0], 6, 12, 3, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030302"), { locked: true, interactive: false });
  b.register("uketsuke", b.box("uketsuke", [2.0, 1.0, 0.6], [-1.6, 0.5, 2.6], b.mat("#c0b8b0")));
  b.register("monshin", b.box("monshin", [1.0, 1.8, 1.0], [2.4, 0.9, 5], b.mat("#a0a8b0")));
  b.register("bed", b.box("bed", [0.8, 0.6, 2.0], [-2.2, 0.3, 8], b.mat("#9890a0")));
  b.register("reizo", b.box("reizo", [1.0, 1.8, 0.8], [2.3, 0.9, 10], b.mat("#8898a0")));
  b.sign("kt-s", ["献血ルーム", "受付終了　あなたが　最後です"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#c0b8b0", fg: "#fff4f0" });
  b.lamp("kt", [0, 2.8, 3.5999999999999996], "#fff4f0", 0.09, 6, true);
  b.lamp("kt", [0, 2.8, 8.399999999999999], "#fff4f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kt-hito", [0.0, 0, 10.6], { ...fig, cloth: "#100808", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kt-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
