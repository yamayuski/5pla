import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 変電所の制御室（x=-3〜3, z=0〜10）。主幹ブレーカー breaker, 配電図 haiden, 計器 keiki, 非常電話 hijoden, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3c403c");
  const wall = b.mat("#686c64");
  const ceil = b.mat("#484c48");
  b.room("hs", [0, 0, 5.0], 6, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#1c1c1c"), { locked: true, interactive: false });
  b.register("breaker", b.box("breaker", [0.5, 1.4, 0.3], [-2.8, 0.9, 4], b.mat("#586058")));
  b.register("haiden", b.box("haiden", [1.2, 0.9, 0.05], [2.95, 1.6, 5], b.mat("#d8e0d0")));
  b.register("keiki", b.box("keiki", [0.9, 0.5, 0.1], [-2.9, 1.7, 7], b.mat("#e0e0d0")));
  b.register("hijoden", b.box("hijoden", [0.3, 0.4, 0.2], [2.8, 1.2, 8], b.mat("#c82020")));
  b.sign("hs-s", ["高電圧", "立入禁止"], [0.8, 0.4], [0, 2.3, 9.9], Math.PI, { bg: "#f0d020", fg: "#c01010" });
  b.lamp("hs", [0, 2.6, 3], "#d0e0f0", 0.12, 6, true);
  b.lamp("hs", [0, 2.6, 7], "#c8d8e8", 0.1, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sagyoin", [2.2, 0, 8.5], { ...fig, cloth: "#303838", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kandenin", [0, 0, 9.2], { ...fig, cloth: "#101418", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
