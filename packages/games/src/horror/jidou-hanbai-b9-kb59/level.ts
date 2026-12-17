import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 峠の駐車スペース（x=-5〜5, z=0〜14）。自販機 jihanki, ベンチ bench2, ガードレール guard, 看板 kanban2, 車 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#2a3a2a");
  const wall = b.mat("#3a4a3a");
  const ceil = b.mat("#0a1a0a");
  b.room("jh", [0, 0, 7.0], 10, 14, 6.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 10, 6.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000100"), { locked: true, interactive: false });
  b.register("jihanki", b.box("jihanki", [1.0, 1.9, 0.8], [0, 0.95, 7], b.mat("#2060c0")));
  b.register("bench2", b.box("bench2", [1.6, 0.5, 0.5], [-3, 0.25, 4], b.mat("#6a5a40")));
  b.register("guard", b.box("guard", [4.0, 0.6, 0.1], [2, 0.7, 11], b.mat("#a0a0a0")));
  b.register("kanban2", b.box("kanban2", [0.8, 1.0, 0.1], [3.8, 1.0, 3], b.mat("#a08030")));
  b.sign("jh-s", ["峠", "つめたい　あたたかい　（あなたの　すきな飲み物）"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#c04040", fg: "#fff0f0" });
  b.lamp("jh", [0, 5.8, 4.2], "#a0d0ff", 0.09, 6, true);
  b.lamp("jh", [0, 5.8, 9.799999999999999], "#a0d0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("jh-hito", [0.0, 0, 12.6], { ...fig, cloth: "#04060a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("jh-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
