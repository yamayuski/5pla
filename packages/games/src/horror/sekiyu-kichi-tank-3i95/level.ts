import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 石油備蓄基地の監視室（x=-3〜3, z=0〜10）。モニター壁 monitor2、液面計 ekimen、巡回日誌 junkai2、非常停止 teishi、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#585c5c");
  const wall = b.mat("#788080");
  const ceil = b.mat("#404444");
  b.room("sy", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#141818"), { locked: true, interactive: false });
  b.register("monitor2", b.box("monitor2", [3.0, 1.2, 0.2], [0, 1.6, 9.8], b.mat("#101810")));
  b.register("ekimen", b.box("ekimen", [0.5, 1.0, 0.3], [-2.5, 0.5, 3], b.mat("#a0b0a0")));
  b.register("junkai2", b.box("junkai2", [0.5, 0.04, 0.4], [1.8, 0.95, 3.5], b.mat("#e8e0c8")));
  b.register("teishi", b.box("teishi", [0.4, 0.4, 0.2], [2.8, 1.4, 6], b.mat("#d02020")));
  b.sign("sy-s", ["監視室", "タンク　十二基"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#406040", fg: "#ffffff" });
  b.lamp("sy", [0, 2.4, 3.0], "#c8e8d0", 0.09, 6, true);
  b.lamp("sy", [0, 2.4, 7.0], "#c8e8d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kanshi", [-1.8, 0, 8.6], { ...fig, cloth: "#383c40", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kanshi2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
