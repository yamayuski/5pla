import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 閉店間際の美容院（x=-3〜3, z=0〜11）。シャンプー台 shanpuu, 鏡 kagami, シャワー sharaa, タオル towel, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#d0c8c0");
  const wall = b.mat("#e0d8d0");
  const ceil = b.mat("#b8b0a8");
  b.room("by", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0808"), { locked: true, interactive: false });
  b.register("shanpuu", b.box("shanpuu", [0.8, 0.9, 1.4], [-1.8, 0.45, 4], b.mat("#808890")));
  b.register("kagami", b.box("kagami", [2.0, 1.2, 0.05], [0.5, 1.5, 0.2], b.mat("#c8d8e0")));
  b.register("sharaa", b.box("sharaa", [0.1, 0.1, 0.4], [-1.8, 1.3, 3.2], b.mat("#a0a0a8")));
  b.register("towel", b.box("towel", [0.4, 0.15, 0.3], [2.4, 0.9, 6], b.mat("#f0f0f0")));
  b.sign("by-s", ["美容院", "本日　最終受付　終了"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#a89c90", fg: "#fff4ec" });
  b.lamp("by", [0, 2.5999999999999996, 3.3], "#fff0e8", 0.09, 6, true);
  b.lamp("by", [0, 2.5999999999999996, 7.699999999999999], "#fff0e8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("by-hito", [1.8, 0, 8.6], { ...fig, cloth: "#181210", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("by-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
