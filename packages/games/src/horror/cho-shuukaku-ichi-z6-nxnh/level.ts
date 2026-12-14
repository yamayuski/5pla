import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 農家のビニールハウス内部（x=-3〜3, z=0〜14）。トマトの畝 une, 灌水タンク tank, 温度管理盤 ondo, 脚立 kyatatsu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a9a6a");
  const wall = b.mat("#8aaa7a");
  const ceil = b.mat("#3a4a30");
  b.room("cs", [0, 0, 7.0], 6, 14, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030503"), { locked: true, interactive: false });
  b.register("une", b.box("une", [0.8, 1.4, 2.4], [-2.2, 0.7, 4], b.mat("#3a6a2a")));
  b.register("tank", b.box("tank", [0.8, 1.2, 0.8], [2.4, 0.6, 6], b.mat("#608090")));
  b.register("ondo", b.box("ondo", [0.4, 0.5, 0.15], [-2.9, 1.5, 9], b.mat("#505850")));
  b.register("kyatatsu", b.box("kyatatsu", [0.6, 1.6, 0.4], [2.0, 0.8, 11], b.mat("#a08860")));
  b.sign("cs-s", ["ハウス", "温室内　扉は　必ず閉めてください"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#385028", fg: "#f0f8d8" });
  b.lamp("cs", [0, 2.8, 4.2], "#fff0c8", 0.09, 6, true);
  b.lamp("cs", [0, 2.8, 9.799999999999999], "#fff0c8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("cs-hito", [0.0, 0, 12.6], { ...fig, cloth: "#080a06", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("cs-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
