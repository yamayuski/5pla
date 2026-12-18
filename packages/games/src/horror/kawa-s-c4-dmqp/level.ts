import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 川の仮設橋と護岸（x=-2〜2, z=0〜14）。足場板 ashiba, 投光器 toukouki, 水位標 suii, 工事フェンス fence, 対岸の詰所の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#485048");
  const wall = b.mat("#586058");
  const ceil = b.mat("#1c241c");
  b.room("ks", [0, 0, 7.0], 4, 14, 3, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 3, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010201"), { locked: true, interactive: false });
  b.register("ashiba", b.box("ashiba", [1.2, 0.1, 10], [0.0, 0.05, 6], b.mat("#a08050")));
  b.register("toukouki", b.box("toukouki", [0.4, 1.4, 0.4], [-1.6, 0.7, 4], b.mat("#e0d020")));
  b.register("suii", b.box("suii", [0.2, 2.0, 0.1], [1.8, 1.0, 8], b.mat("#d0d0d0")));
  b.register("fence", b.box("fence", [0.1, 1.2, 3], [-1.9, 0.6, 10], b.mat("#d08020")));
  b.sign("ks-s", ["工事現場入口", "増水時は　橋に　立ち入るな"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#283020", fg: "#f0f0c8" });
  b.lamp("ks", [0, 2.8, 4.2], "#e0e8c0", 0.09, 6, true);
  b.lamp("ks", [0, 2.8, 9.799999999999999], "#e0e8c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ks-hito", [0.0, 0, 12.4], { ...fig, cloth: "#040504", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ks-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
