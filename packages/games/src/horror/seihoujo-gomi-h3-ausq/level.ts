import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 高速のサービスエリアの仮眠室（x=-3〜3, z=0〜12）。簡易ベッド bed, ロッカー rokka, 自販機 jihanki, 時計 tokei, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6a64");
  const wall = b.mat("#7a7a74");
  const ceil = b.mat("#3a3a36");
  b.room("sg", [0, 0, 6.0], 6, 12, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040404"), { locked: true, interactive: false });
  b.register("bed", b.box("bed", [0.9, 0.5, 2.0], [-2.0, 0.25, 3.5], b.mat("#586068")));
  b.register("rokka", b.box("rokka", [0.9, 1.8, 0.5], [2.4, 0.9, 5], b.mat("#808890")));
  b.register("jihanki", b.box("jihanki", [0.8, 1.8, 0.7], [-2.5, 0.9, 8], b.mat("#c02020")));
  b.register("tokei", b.box("tokei", [0.4, 0.4, 0.05], [0, 2.2, 11.9], b.mat("#d0d0c8")));
  b.sign("sg-s", ["仮眠室", "仮眠は　四時間まで　（靴は　揃えてください）"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#484c44", fg: "#e0e8d8" });
  b.lamp("sg", [0, 2.4, 3.5999999999999996], "#d8e0d0", 0.09, 6, true);
  b.lamp("sg", [0, 2.4, 8.399999999999999], "#d8e0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sg-hito", [0.0, 0, 10.6], { ...fig, cloth: "#08080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sg-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
