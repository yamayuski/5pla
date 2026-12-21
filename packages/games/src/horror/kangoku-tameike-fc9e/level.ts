import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ため池の水門小屋（x=-3〜3, z=0〜11）。水門ハンドル handoru, 鎖 kusari, 水位標 hyou, 小屋の窓 mado3, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5848");
  const wall = b.mat("#687860");
  const ceil = b.mat("#2a3028");
  b.room("kt", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080c08"), { locked: true, interactive: false });
  b.register("handoru", b.box("handoru", [0.6, 0.6, 0.2], [-2.7, 1.2, 3], b.mat("#707860")));
  b.register("kusari", b.box("kusari", [0.3, 1.4, 0.3], [2.5, 0.7, 4], b.mat("#585850")));
  b.register("hyou", b.box("hyou", [0.3, 1.8, 0.1], [-2.7, 0.9, 6.5], b.mat("#d0c8a0")));
  b.register("mado3", b.box("mado3", [1.0, 1.0, 0.1], [2.8, 1.5, 8], b.mat("#304048")));
  b.sign("kt-s", ["水門小屋", "水門管理　立入禁止"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#506040", fg: "#f0f8e0" });
  b.lamp("kt", [0, 2.5999999999999996, 3.3], "#a8d0b0", 0.09, 6, true);
  b.lamp("kt", [0, 2.5999999999999996, 7.699999999999999], "#a8d0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kodomo-k", [1.7, 0, 8.8], { ...fig, cloth: "#709098", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kodomo-k2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
