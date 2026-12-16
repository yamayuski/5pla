import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 沢沿いの発電所（x=-3〜3, z=0〜11）。メーター meta, 制御盤 seigyo, 水車の軸 jiku, 配管 haikan, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5258");
  const wall = b.mat("#5a6268");
  const ceil = b.mat("#2a3238");
  b.room("sh", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020306"), { locked: true, interactive: false });
  b.register("meta", b.box("meta", [0.5, 0.5, 0.1], [-2.8, 1.5, 3], b.mat("#c8c8b8")));
  b.register("seigyo", b.box("seigyo", [1.2, 1.8, 0.5], [2.4, 0.9, 4], b.mat("#506058")));
  b.register("jiku", b.box("jiku", [0.4, 0.4, 2.0], [0, 0.6, 6.5], b.mat("#606468")));
  b.register("haikan", b.box("haikan", [0.4, 0.4, 2.0], [-2.2, 0.4, 9], b.mat("#485048")));
  b.sign("sh-s", ["発電所", "無人運転中　（点検は　二名以上で　実施）"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#2a3238", fg: "#d8f0ff" });
  b.lamp("sh", [0, 2.5999999999999996, 3.3], "#a8d0e0", 0.09, 6, true);
  b.lamp("sh", [0, 2.5999999999999996, 7.699999999999999], "#a8d0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sh-hito", [0.0, 0, 9.4], { ...fig, cloth: "#06080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sh-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
