import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山寺近くの、遍路宿の相部屋（x=-3〜3, z=0〜11）。布団の列 futon, 笈摺 oizuru, 納経帳 nokyo, 鈴 suzu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5848");
  const wall = b.mat("#806a58");
  const ceil = b.mat("#2c2018");
  b.room("hr", [0, 0, 5.5], 6, 11, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080604"), { locked: true, interactive: false });
  b.register("futon", b.box("futon", [2.4, 0.2, 1.0], [-1.6, 0.1, 3.5], b.mat("#a09080")));
  b.register("oizuru", b.box("oizuru", [0.5, 0.8, 0.2], [2.6, 1.2, 5], b.mat("#e0e0d0")));
  b.register("nokyo", b.box("nokyo", [0.3, 0.05, 0.2], [-2.5, 0.6, 8], b.mat("#c8c0a0")));
  b.register("suzu", b.box("suzu", [0.15, 0.15, 0.15], [2.6, 1.1, 9.5], b.mat("#c0a040")));
  b.sign("hr-s", ["遍路宿", "本日　宿泊　六名"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#504030", fg: "#fff0d0" });
  b.lamp("hr", [0, 2.3, 3.3], "#e0c890", 0.09, 6, true);
  b.lamp("hr", [0, 2.3, 7.699999999999999], "#e0c890", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("henro-sou", [-1.6, 0, 8.6], { ...fig, cloth: "#e8e8e0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("henro-sou2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
