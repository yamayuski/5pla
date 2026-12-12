import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 清掃工場のピット通路（x=-3〜3, z=0〜12）。ピットの窓 pit2, クレーン操作盤 sousa, 防護服 bougo, 排気ダクト duct, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5e58");
  const wall = b.mat("#787c76");
  const ceil = b.mat("#383c36");
  b.room("gm", [0, 0, 6.0], 6, 12, 3.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080a08"), { locked: true, interactive: false });
  b.register("pit2", b.box("pit2", [3.0, 1.2, 0.2], [0, 1.4, 3.2], b.mat("#4a5a4a")));
  b.register("sousa", b.box("sousa", [0.8, 1.0, 0.5], [-2.4, 0.5, 6], b.mat("#6a7078")));
  b.register("bougo", b.box("bougo", [0.5, 1.6, 0.4], [2.6, 0.8, 7], b.mat("#c0c850")));
  b.register("duct", b.box("duct", [0.8, 0.8, 2.0], [-2.4, 2.0, 9], b.mat("#8a9098")));
  b.sign("gm-s", ["清掃工場", "ごみピット　危険区域"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#c03020", fg: "#ffffff" });
  b.lamp("gm", [0, 3.5999999999999996, 3.5999999999999996], "#c8e0c0", 0.09, 6, true);
  b.lamp("gm", [0, 3.5999999999999996, 8.399999999999999], "#c8e0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("haikibutsu", [1.6, 0, 9.8], { ...fig, cloth: "#3a3a30", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("haikibutsu2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
