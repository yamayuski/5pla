import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 工場の社員食堂の厨房（x=-3〜3, z=0〜10）。大鍋 nabe、冷蔵庫 reizouko、食券機 shokken、配膳口 haizen、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#707870");
  const wall = b.mat("#98a098");
  const ceil = b.mat("#586058");
  b.room("sd", [0, 0, 5.0], 6, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#1c201c"), { locked: true, interactive: false });
  b.register("nabe", b.box("nabe", [1.2, 0.8, 1.2], [-2.0, 0.4, 4], b.mat("#808888")));
  b.register("reizouko", b.box("reizouko", [1.0, 1.9, 0.8], [2.3, 0.95, 3], b.mat("#d0d8d8")));
  b.register("shokken", b.box("shokken", [0.6, 1.4, 0.4], [-2.5, 0.7, 7], b.mat("#406080")));
  b.register("haizen", b.box("haizen", [2.2, 0.4, 0.1], [0.5, 1.2, 9.8], b.mat("#a0a8a0")));
  b.sign("sd-s", ["厨房", "従業員の健康は　食から"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#40a060", fg: "#ffffff" });
  b.lamp("sd", [0, 2.5999999999999996, 3.0], "#f0f0d8", 0.09, 6, true);
  b.lamp("sd", [0, 2.5999999999999996, 7.0], "#f0f0d8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("chouri", [1.8, 0, 8.4], { ...fig, cloth: "#e0e0e0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("chouri2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
