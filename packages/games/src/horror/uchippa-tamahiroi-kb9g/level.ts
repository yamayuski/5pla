import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ゴルフ練習場の打席フロア（x=-6〜6, z=0〜12）。ボール自動供給機 dispenser、打席 bay-3、ネット net、レッスン表 lesson、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#2a5a30");
  const wall = b.mat("#6a7a70");
  const ceil = b.mat("#2a2e2a");
  b.room("golf", [0, 0, 6.0], 12, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 12, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#3a4a3a"), { locked: true, interactive: false });
  b.register("dispenser", b.box("dispenser", [0.6, 1.2, 0.6], [-5.5, 0.6, 3], b.mat("#c8c8c0")));
  b.register("bay-3", b.box("bay-3", [1.6, 0.1, 1.6], [0, 0.05, 5], b.mat("#3a8a40")));
  b.register("net", b.box("net", [12, 3, 0.05], [0, 1.5, 11.8], b.mat("#101410")));
  b.register("lesson", b.box("lesson", [1.0, 0.7, 0.05], [5.9, 1.6, 7], b.mat("#e8e8d8")));
  b.sign("bayno", ["打席", "１２／１２"], [0.9, 0.4], [-5.95, 2.0, 7], Math.PI / 2, { bg: "#202820", fg: "#f0f060" });
  b.lamp("golf", [-3, 2.8, 4], "#ffffd0", 0.3, 9, true);
  b.lamp("golf", [3, 2.8, 9], "#ffffd0", 0.25, 9, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("caddie", [3, 0, 11], { ...fig, cloth: "#e8e8e8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("swing", [-3, 0, 10.5], { ...fig, cloth: "#080808", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
