import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 旧病棟の廊下（x=-2〜2, z=0〜14）。ナースコール盤 nurse、病室札 satsu、車椅子 kuruma2、巡回記録 junkai、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#78807c");
  const wall = b.mat("#9aa49e");
  const ceil = b.mat("#545c58");
  b.room("rn", [0, 0, 7.0], 4, 14, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#181c1a"), { locked: true, interactive: false });
  b.register("nurse", b.box("nurse", [0.5, 0.4, 0.1], [-1.9, 1.5, 3], b.mat("#c04040")));
  b.register("satsu", b.box("satsu", [0.3, 0.2, 0.04], [1.9, 1.6, 6], b.mat("#e0e0d0")));
  b.register("kuruma2", b.box("kuruma2", [0.6, 0.9, 0.6], [-1.2, 0.45, 8], b.mat("#404848")));
  b.register("junkai", b.box("junkai", [0.4, 0.04, 0.3], [1.7, 0.95, 10], b.mat("#e8e4d0")));
  b.sign("rn-s", ["旧病棟", "四階　廃止予定"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#608070", fg: "#ffffff" });
  b.lamp("rn", [0, 2.4, 4.2], "#d8f0e0", 0.09, 6, true);
  b.lamp("rn", [0, 2.4, 9.799999999999999], "#d8f0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kanja3", [0.2, 0, 11.8], { ...fig, cloth: "#d0d8d4", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kanja4", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
