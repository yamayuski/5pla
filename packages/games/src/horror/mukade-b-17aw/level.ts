import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古墳公園の石室内部（x=-2〜2, z=0〜10）。壁画 hekiga, 石棺 sekkan, 説明柱 setsumei, 懐中電灯台 dento, 石室の入口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5a50");
  const wall = b.mat("#3a3a30");
  const ceil = b.mat("#030302");
  b.room("mk", [0, 0, 5.0], 4, 10, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000000"), { locked: true, interactive: false });
  b.register("hekiga", b.box("hekiga", [2.4, 1.4, 0.1], [0.0, 1.2, 3.0], b.mat("#6a3a2a")));
  b.register("sekkan", b.box("sekkan", [1.6, 0.8, 0.9], [-0.8, 0.4, 5.2], b.mat("#4a4a44")));
  b.register("setsumei", b.box("setsumei", [0.3, 1.2, 0.3], [1.7, 0.6, 6.6], b.mat("#8a8a80")));
  b.register("dento", b.box("dento", [0.4, 0.8, 0.4], [-1.6, 0.4, 8.0], b.mat("#606058")));
  b.sign("mk-s", ["石室", "立入禁止　夜間　保存のため"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#030302", fg: "#f0d8a0" });
  b.lamp("mk", [0, 2.1999999999999997, 3.0], "#f0d8a0", 0.09, 6, true);
  b.lamp("mk", [0, 2.1999999999999997, 7.0], "#f0d8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("mk-hito", [0.0, 0, 8.6], { ...fig, cloth: "#010100", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("mk-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
