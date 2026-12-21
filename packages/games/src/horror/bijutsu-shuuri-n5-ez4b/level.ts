import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 美容院のフロア（x=-3〜3, z=0〜11）。鏡 kagami, シャンプー台 shampoo, ドライヤー dryer, レジ rejii, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#e0d0d0");
  const wall = b.mat("#f0e0e0");
  const ceil = b.mat("#806870");
  b.room("bj", [0, 0, 5.5], 6, 11, 2.9, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.9, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040304"), { locked: true, interactive: false });
  b.register("kagami", b.box("kagami", [2.4, 1.4, 0.1], [-1.5, 1.4, 2.2], b.mat("#a0b0c0")));
  b.register("shampoo", b.box("shampoo", [1.0, 0.9, 1.4], [2.2, 0.45, 5], b.mat("#e0e0e0")));
  b.register("dryer", b.box("dryer", [0.6, 1.2, 0.6], [-2.5, 0.6, 7.5], b.mat("#c0c0c0")));
  b.register("rejii", b.box("rejii", [1.2, 1.0, 0.5], [1.8, 0.5, 9.5], b.mat("#806060")));
  b.sign("bj-s", ["店内", "本日の営業は　終了しました"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#805060", fg: "#fff0f8" });
  b.lamp("bj", [0, 2.6999999999999997, 3.3], "#fff0f0", 0.09, 6, true);
  b.lamp("bj", [0, 2.6999999999999997, 7.699999999999999], "#fff0f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("bj-hito", [0.0, 0, 9.6], { ...fig, cloth: "#08040a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("bj-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
