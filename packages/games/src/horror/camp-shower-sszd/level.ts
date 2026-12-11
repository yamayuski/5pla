import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** キャンプ場のシャワー棟（x=-3〜3, z=0〜11）。シャワー室 shower, 脱衣棚 datsui, 洗面台 senmen2, 使用札 fuda3, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a8a7a");
  const wall = b.mat("#9aaa9a");
  const ceil = b.mat("#4a5a4a");
  b.room("cs", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0e140e"), { locked: true, interactive: false });
  b.register("shower", b.box("shower", [1.0, 2.0, 1.0], [-2.4, 1.0, 6], b.mat("#a0b0b0")));
  b.register("datsui", b.box("datsui", [1.4, 0.6, 0.4], [2.4, 0.3, 4], b.mat("#8a7a50")));
  b.register("senmen2", b.box("senmen2", [0.8, 0.9, 0.4], [2.5, 0.45, 8], b.mat("#c0c8c0")));
  b.register("fuda3", b.box("fuda3", [0.2, 0.2, 0.05], [-1.8, 1.6, 5.4], b.mat("#c02020")));
  b.sign("cs-s", ["シャワー棟", "夜十時以降　使用禁止"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#3a6a3a", fg: "#ffffff" });
  b.lamp("cs", [0, 2.4, 3.3], "#d0f0d0", 0.09, 6, true);
  b.lamp("cs", [0, 2.4, 7.699999999999999], "#d0f0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("nureta", [-1.2, 0, 9.4], { ...fig, cloth: "#505858", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("nureta2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
