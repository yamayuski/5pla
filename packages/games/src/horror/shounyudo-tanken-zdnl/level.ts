import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 鍾乳洞の見学通路（x=-2〜2, z=0〜14）。配電盤 haiden、見学順路の看板 junro、地底湖 kohan、石筍 sekijun、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#383c40");
  const wall = b.mat("#586068");
  const ceil = b.mat("#404850");
  b.room("sh2", [0, 0, 7.0], 4, 14, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#202428"), { locked: true, interactive: false });
  b.register("haiden", b.box("haiden", [0.6, 0.9, 0.25], [-1.85, 1.3, 3], b.mat("#586058")));
  b.register("junro", b.box("junro", [0.7, 0.5, 0.05], [1.95, 1.4, 5], b.mat("#e0e0d0")));
  b.register("kohan", b.box("kohan", [1.6, 0.05, 2.0], [0, 0.03, 9], b.mat("#182830")));
  b.register("sekijun", b.cylinder("sekijun", 0.3, 1.3, [1.5, 0.65, 11.5], b.mat("#808878")));
  b.sign("sj-s", ["順路", "この先　地底湖"], [0.8, 0.4], [0, 2.4, 13.9], Math.PI, { bg: "#102030", fg: "#c0e0f0" });
  b.lamp("sh2", [0, 2.8, 4], "#a0c8ff", 0.2, 7, true);
  b.lamp("sh2", [0, 2.8, 10], "#90b8f0", 0.18, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kankyaku", [1.4, 0, 9], { ...fig, cloth: "#303840", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("dokutsu", [0, 0, 13.0], { ...fig, cloth: "#506068", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
