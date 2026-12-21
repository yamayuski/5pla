import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 雑居ビルの雀荘の店内（x=-3〜3, z=0〜11）。麻雀卓 taku, 牌 hai, 点棒入れ tenbo, 灰皿 haizara, 非常階段の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#608060");
  const wall = b.mat("#304830");
  const ceil = b.mat("#060a06");
  b.room("mj", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000100"), { locked: true, interactive: false });
  b.register("taku", b.box("taku", [1.4, 0.8, 1.4], [-0.6, 0.4, 3.6], b.mat("#206030")));
  b.register("hai", b.box("hai", [0.6, 0.1, 0.2], [-0.6, 0.85, 3.0], b.mat("#f0f0e0")));
  b.register("tenbo", b.box("tenbo", [0.4, 0.2, 0.3], [1.2, 0.9, 3.6], b.mat("#c0a040")));
  b.register("haizara", b.box("haizara", [0.3, 0.1, 0.3], [-2.2, 0.9, 6.4], b.mat("#808080")));
  b.sign("mj-s", ["雀荘", "最終　半荘　勝者　総取り　途中　退席　不可"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#060a06", fg: "#e0ffd0" });
  b.lamp("mj", [0, 2.5999999999999996, 3.3], "#e0ffd0", 0.09, 6, true);
  b.lamp("mj", [0, 2.5999999999999996, 7.699999999999999], "#e0ffd0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("mj-hito", [0.0, 0, 9.4], { ...fig, cloth: "#010201", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("mj-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
