import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 運転訓練センターの模擬運転台（x=-3〜3, z=0〜10）。運転台 unten、速度計 sokudo、ブレーキ brake、指令表 shirei、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5258");
  const wall = b.mat("#6a747a");
  const ceil = b.mat("#2e363a");
  b.room("un", [0, 0, 5.0], 6, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#101416"), { locked: true, interactive: false });
  b.register("unten", b.box("unten", [1.8, 1.0, 1.0], [0, 0.5, 3.5], b.mat("#586870")));
  b.register("sokudo", b.box("sokudo", [0.4, 0.3, 0.1], [-0.6, 1.1, 3.0], b.mat("#202428")));
  b.register("brake", b.box("brake", [0.2, 0.3, 0.2], [0.6, 1.1, 3.0], b.mat("#c03020")));
  b.register("shirei", b.box("shirei", [1.0, 0.8, 0.1], [2.8, 1.5, 5.5], b.mat("#e0e0d0")));
  b.sign("un-s", ["訓練", "最終課題　実施中"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#2060a0", fg: "#ffffff" });
  b.lamp("un", [0, 2.5999999999999996, 3.0], "#d0f0ff", 0.09, 6, true);
  b.lamp("un", [0, 2.5999999999999996, 7.0], "#d0f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shashou", [-1.6, 0, 7.6], { ...fig, cloth: "#304060", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shashou2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
