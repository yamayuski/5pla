import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 閉店後モールの貸出ベビーカー置き場（x=-3〜3, z=0〜11）。ベビーカー列 stroller, 貸出台帳 daichou, 授乳室の扉 jonyu, 迷子放送器 maigo, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8a90");
  const wall = b.mat("#9a9aa0");
  const ceil = b.mat("#303034");
  b.room("bc", [0, 0, 5.5], 6, 11, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#08080a"), { locked: true, interactive: false });
  b.register("stroller", b.box("stroller", [1.6, 0.9, 0.6], [-2.0, 0.45, 3], b.mat("#d08090")));
  b.register("daichou", b.box("daichou", [0.5, 0.05, 0.35], [2.4, 0.9, 4.6], b.mat("#f0f0e8")));
  b.register("jonyu", b.box("jonyu", [0.9, 2.0, 0.1], [-2.9, 1.0, 7], b.mat("#e8c8d8")));
  b.register("maigo", b.box("maigo", [0.3, 0.2, 0.2], [2.6, 1.6, 9], b.mat("#505058")));
  b.sign("bc-s", ["貸出場", "ベビーカー　貸出中　0台"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#585860", fg: "#fff8f8" });
  b.lamp("bc", [0, 2.8, 3.3], "#fff0f0", 0.09, 6, true);
  b.lamp("bc", [0, 2.8, 7.699999999999999], "#fff0f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("baby-hito", [1.8, 0, 8.6], { ...fig, cloth: "#1c1418", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("baby-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
