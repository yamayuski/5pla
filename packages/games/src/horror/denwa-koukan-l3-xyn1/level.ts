import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 旧電話局の交換室（x=-3〜3, z=0〜11）。交換台 kokandai, プラグ plug, ヘッドセット headset, 帳簿 chobo, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5048");
  const wall = b.mat("#5a6058");
  const ceil = b.mat("#282e28");
  b.room("dk", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030403"), { locked: true, interactive: false });
  b.register("kokandai", b.box("kokandai", [2.4, 1.2, 0.8], [0, 0.6, 3], b.mat("#3a3a30")));
  b.register("plug", b.box("plug", [0.4, 0.05, 0.3], [-1.0, 1.25, 3.4], b.mat("#c0a040")));
  b.register("headset", b.box("headset", [0.3, 0.2, 0.2], [1.2, 1.3, 3.4], b.mat("#202020")));
  b.register("chobo", b.box("chobo", [0.6, 0.1, 0.4], [-2.5, 0.9, 7], b.mat("#a09060")));
  b.sign("dk-s", ["交換室", "通話記録　要記入　（夜間　取り次ぎ禁止）"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#383e30", fg: "#f0f8d8" });
  b.lamp("dk", [0, 2.5999999999999996, 3.3], "#d8e8c0", 0.09, 6, true);
  b.lamp("dk", [0, 2.5999999999999996, 7.699999999999999], "#d8e8c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("dk-hito", [0.0, 0, 9.4], { ...fig, cloth: "#06080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("dk-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
