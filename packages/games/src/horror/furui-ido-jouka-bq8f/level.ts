import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古民家の庭の井戸（x=-3〜3, z=0〜12）。井戸 ido, 蓋 futa, 釣瓶 tsurube, 石灯籠 tourou2, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5446");
  const wall = b.mat("#6a7466");
  const ceil = b.mat("#2a3228");
  b.room("fi", [0, 0, 6.0], 6, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080c08"), { locked: true, interactive: false });
  b.register("ido", b.box("ido", [1.2, 0.9, 1.2], [0, 0.45, 6], b.mat("#6a6a60")));
  b.register("futa", b.box("futa", [1.0, 0.1, 0.5], [0.3, 0.95, 6], b.mat("#6a5a40")));
  b.register("tsurube", b.box("tsurube", [0.3, 0.3, 0.3], [0.9, 1.8, 6], b.mat("#5a4a30")));
  b.register("tourou2", b.box("tourou2", [0.5, 1.2, 0.5], [-2.4, 0.6, 4], b.mat("#808878")));
  b.sign("fi-s", ["古民家", "取り壊し予定　井戸は埋め戻し"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#4a6a4a", fg: "#ffffff" });
  b.lamp("fi", [0, 3.0, 3.5999999999999996], "#c8e8c8", 0.09, 6, true);
  b.lamp("fi", [0, 3.0, 8.399999999999999], "#c8e8c8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("idoonna", [0.4, 0, 8.6], { ...fig, cloth: "#202428", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("idoonna2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
