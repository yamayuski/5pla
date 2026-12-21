import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 美容院の店内（x=-3〜3, z=0〜11）。シャンプー台 shampoo, 鏡 kagami, ドライヤー dryer, 会計台 kaikei, 勝手口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8b8b0");
  const wall = b.mat("#d8c8c0");
  const ceil = b.mat("#605048");
  b.room("bj", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010101"), { locked: true, interactive: false });
  b.register("shampoo", b.box("shampoo", [0.8, 0.8, 1.4], [-2.2, 0.4, 3], b.mat("#e0e0e0")));
  b.register("kagami", b.box("kagami", [0.1, 1.4, 1.6], [2.9, 1.4, 5], b.mat("#a0b0c0")));
  b.register("dryer", b.box("dryer", [0.3, 0.4, 0.3], [-2.0, 1.2, 7], b.mat("#202020")));
  b.register("kaikei", b.box("kaikei", [1.2, 1.0, 0.6], [1.6, 0.5, 9], b.mat("#807060")));
  b.sign("bj-s", ["美容院", "施術後は　鏡を　見ないでください"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#503830", fg: "#f8ece0" });
  b.lamp("bj", [0, 2.5999999999999996, 3.3], "#f8e8e0", 0.09, 6, true);
  b.lamp("bj", [0, 2.5999999999999996, 7.699999999999999], "#f8e8e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("bj-hito", [0.0, 0, 9.4], { ...fig, cloth: "#060505", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("bj-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
