import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 嵐の屋上（x=-3〜3, z=0〜13）。避雷針 hirai, 貯水槽 chosui, 室外機 shitsugai, 手すり tesuri, 塔屋の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#505860");
  const wall = b.mat("#606870");
  const ceil = b.mat("#202428");
  b.room("km", [0, 0, 6.5], 6, 13, 3.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010103"), { locked: true, interactive: false });
  b.register("hirai", b.box("hirai", [0.1, 3.0, 0.1], [-2.0, 1.5, 3], b.mat("#a0a0a0")));
  b.register("chosui", b.box("chosui", [1.6, 1.6, 1.6], [2.0, 0.8, 5], b.mat("#708090")));
  b.register("shitsugai", b.box("shitsugai", [0.8, 0.8, 0.6], [-2.2, 0.4, 8], b.mat("#909498")));
  b.register("tesuri", b.box("tesuri", [0.1, 1.0, 6], [0.0, 0.5, 12.5], b.mat("#606060")));
  b.sign("km-s", ["屋上出口", "雷鳴時は　屋上に　出ない"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#202830", fg: "#d8e8ff" });
  b.lamp("km", [0, 3.3, 3.9], "#d0e0f8", 0.09, 6, true);
  b.lamp("km", [0, 3.3, 9.1], "#d0e0f8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("km-hito", [0.0, 0, 11.6], { ...fig, cloth: "#040508", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("km-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
