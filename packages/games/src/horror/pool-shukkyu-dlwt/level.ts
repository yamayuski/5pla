import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 流水プールの監視小屋（x=-3〜3, z=0〜12）。流れ nagare, 浮き輪 ukiwa, 監視台 kanshi, 排水口 haisui, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a7a8a");
  const wall = b.mat("#6a9aaa");
  const ceil = b.mat("#2a4a5a");
  b.room("pl", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#061014"), { locked: true, interactive: false });
  b.register("nagare", b.box("nagare", [2.6, 0.2, 5.0], [-0.2, 0.1, 5.5], b.mat("#2a6a8a")));
  b.register("ukiwa", b.box("ukiwa", [0.6, 0.3, 0.6], [0.4, 0.3, 3], b.mat("#e04040")));
  b.register("kanshi", b.box("kanshi", [0.8, 2.0, 0.8], [2.4, 1.0, 8], b.mat("#d0d0c0")));
  b.register("haisui", b.box("haisui", [0.5, 0.05, 0.5], [-2.4, 0.03, 9], b.mat("#303838")));
  b.sign("pl-s", ["プール", "閉園　流れは止めること"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#2a8aaa", fg: "#ffffff" });
  b.lamp("pl", [0, 2.8, 3.5999999999999996], "#c0f0ff", 0.09, 6, true);
  b.lamp("pl", [0, 2.8, 8.399999999999999], "#c0f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("oboreta", [-1.6, 0, 9.4], { ...fig, cloth: "#203038", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("oboreta2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
