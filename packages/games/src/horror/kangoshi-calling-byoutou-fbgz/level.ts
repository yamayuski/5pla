import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の病棟（x=-2〜2, z=0〜14）。ナースステーション station、コール表示盤 call、八号室の扉 room8、車椅子 kurumaisu、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c0c8c0");
  const wall = b.mat("#e0e8e0");
  const ceil = b.mat("#909890");
  b.room("nc", [0, 0, 7.0], 4, 14, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#242a24"), { locked: true, interactive: false });
  b.register("station", b.box("station", [1.6, 1.0, 0.7], [-1.2, 0.5, 3], b.mat("#a8b0a8")));
  b.register("call", b.box("call", [0.5, 0.3, 0.1], [-1.9, 1.4, 5], b.mat("#202020")));
  b.register("room8", b.box("room8", [0.1, 2.0, 1.0], [1.95, 1.0, 8], b.mat("#d0d8d0")));
  b.register("kurumaisu", b.box("kurumaisu", [0.6, 0.9, 0.6], [-1.4, 0.45, 10], b.mat("#406080")));
  b.sign("nc-s", ["八号室", "空室"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#808880", fg: "#ffffff" });
  b.lamp("nc", [0, 2.5999999999999996, 4.2], "#e0f8e8", 0.09, 6, true);
  b.lamp("nc", [0, 2.5999999999999996, 9.799999999999999], "#e0f8e8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kanja5", [-1.0, 0, 11.6], { ...fig, cloth: "#b8c8c8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kanja6", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
