import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 閉店後の回転寿司店（x=-3〜3, z=0〜11）。レーン lane, 蓋つきの皿 sara, 醤油差し shoyu, 注文タブレット tablet, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8b8a0");
  const wall = b.mat("#d8c8b0");
  const ceil = b.mat("#706858");
  b.room("kz", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#070605"), { locked: true, interactive: false });
  b.register("lane", b.box("lane", [2.2, 0.4, 0.8], [0, 0.5, 4], b.mat("#8a8a80")));
  b.register("sara", b.box("sara", [0.3, 0.15, 0.3], [0.6, 0.75, 4], b.mat("#f0f0f0")));
  b.register("shoyu", b.box("shoyu", [0.1, 0.2, 0.1], [-2.3, 0.9, 6], b.mat("#202020")));
  b.register("tablet", b.box("tablet", [0.3, 0.2, 0.05], [2.3, 1.0, 7], b.mat("#303038")));
  b.sign("kz-s", ["回転寿司", "本日の営業は終了しました"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#a89878", fg: "#fff0d8" });
  b.lamp("kz", [0, 2.5999999999999996, 3.3], "#fff0d0", 0.09, 6, true);
  b.lamp("kz", [0, 2.5999999999999996, 7.699999999999999], "#fff0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kz-hito", [-1.8, 0, 8.4], { ...fig, cloth: "#14100a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kz-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
