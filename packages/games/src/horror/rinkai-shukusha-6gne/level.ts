import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 海辺の林間・臨海学校の宿舎（x=-3〜3, z=0〜11）。布団の列 futon, 点呼板 tenko, 水筒 suito, 窓際の砂 suna, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5a50");
  const wall = b.mat("#6a6a60");
  const ceil = b.mat("#32322a");
  b.room("rs", [0, 0, 5.5], 6, 11, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030404"), { locked: true, interactive: false });
  b.register("futon", b.box("futon", [1.4, 0.2, 2.0], [-1.5, 0.1, 4], b.mat("#c0c0d0")));
  b.register("tenko", b.box("tenko", [0.6, 0.8, 0.05], [2.6, 1.2, 3], b.mat("#a09070")));
  b.register("suito", b.box("suito", [0.2, 0.3, 0.2], [1.8, 0.15, 7], b.mat("#4070b0")));
  b.register("suna", b.box("suna", [1.2, 0.05, 0.8], [-2.2, 0.03, 9], b.mat("#d8c898")));
  b.sign("rs-s", ["宿舎", "就寝　二十一時　（点呼　二名　欠席）"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#384030", fg: "#f0ffe0" });
  b.lamp("rs", [0, 2.1999999999999997, 3.3], "#d8e8d0", 0.09, 6, true);
  b.lamp("rs", [0, 2.1999999999999997, 7.699999999999999], "#d8e8d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("rs-hito", [0.0, 0, 9.0], { ...fig, cloth: "#06080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("rs-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
