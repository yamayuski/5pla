import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 空き地の仮設詰所（x=-3〜3, z=0〜11）。土管 dokan, 看板 kanban, 三角コーン cone, 作業灯 sagyou, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5a4a");
  const wall = b.mat("#6a6a5a");
  const ceil = b.mat("#20201a");
  b.room("ad", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060604"), { locked: true, interactive: false });
  b.register("dokan", b.box("dokan", [1.4, 1.0, 2.0], [-1.8, 0.5, 3.5], b.mat("#808078")));
  b.register("kanban", b.box("kanban", [0.9, 0.6, 0.05], [2.9, 1.6, 4.8], b.mat("#e0d8a0")));
  b.register("cone", b.box("cone", [0.3, 0.5, 0.3], [-2.4, 0.25, 7.5], b.mat("#e06820")));
  b.register("sagyou", b.box("sagyou", [0.3, 0.3, 0.2], [2.4, 0.9, 9], b.mat("#f0e080")));
  b.sign("ad-s", ["詰所", "明日　撤去工事　空き地"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#34342a", fg: "#fff8d0" });
  b.lamp("ad", [0, 2.4, 3.3], "#f0e8a8", 0.09, 6, true);
  b.lamp("ad", [0, 2.4, 7.699999999999999], "#f0e8a8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("doukan-hito", [-1.6, 0, 8.6], { ...fig, cloth: "#10100a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("doukan-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
