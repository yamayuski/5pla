import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 丘の上の、観望会の休憩用プレハブ（x=-3〜3, z=0〜11）。望遠鏡 bouenkyou, 星座早見盤 hayami, 懐中電灯の赤フィルター filter, 参加者名簿 meibo2, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#2c3040");
  const wall = b.mat("#404458");
  const ceil = b.mat("#14161e");
  b.room("rs", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020308"), { locked: true, interactive: false });
  b.register("bouenkyou", b.box("bouenkyou", [0.3, 1.2, 0.3], [-1.8, 0.6, 3], b.mat("#d0d0d0")));
  b.register("hayami", b.box("hayami", [0.4, 0.05, 0.4], [2.5, 0.95, 5], b.mat("#304878")));
  b.register("filter", b.box("filter", [0.2, 0.2, 0.2], [-2.5, 0.95, 7.5], b.mat("#c02020")));
  b.register("meibo2", b.box("meibo2", [0.4, 0.05, 0.3], [2.5, 0.95, 9], b.mat("#d8d0b0")));
  b.sign("rs-s", ["観望会", "流星群　極大　午前三時"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#202438", fg: "#f0e0e0" });
  b.lamp("rs", [0, 2.4, 3.3], "#e0a0a0", 0.09, 6, true);
  b.lamp("rs", [0, 2.4, 7.699999999999999], "#e0a0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ryusei-kodomo", [-1.6, 0, 8.6], { ...fig, cloth: "#e0e0f0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ryusei-kodomo2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
