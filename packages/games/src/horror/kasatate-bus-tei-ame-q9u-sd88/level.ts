import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 雨の夜の田舎のバス停（x=-2.5〜2.5, z=0〜10）。傘立て kasatate, 時刻表 jikoku, ベンチ bench, 自販機 jihanki, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#505850");
  const wall = b.mat("#606860");
  const ceil = b.mat("#1c2024");
  b.room("ka", [0, 0, 5.0], 5, 10, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#04060a"), { locked: true, interactive: false });
  b.register("kasatate", b.box("kasatate", [0.4, 0.8, 0.4], [-1.8, 0.4, 4], b.mat("#808888")));
  b.register("jikoku", b.box("jikoku", [0.4, 0.8, 0.05], [2.4, 1.4, 3], b.mat("#e8e8d8")));
  b.register("bench", b.box("bench", [1.8, 0.5, 0.5], [0, 0.25, 2], b.mat("#605040")));
  b.register("jihanki", b.box("jihanki", [0.8, 1.8, 0.6], [1.8, 0.9, 8], b.mat("#d04040")));
  b.sign("ka-s", ["バス停", "最終便　二十三時五十九分"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#303830", fg: "#e0f0ff" });
  b.lamp("ka", [0, 2.8, 3.0], "#d0e0e8", 0.09, 6, true);
  b.lamp("ka", [0, 2.8, 7.0], "#d0e0e8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ka-hito", [-1.5, 0, 7.5], { ...fig, cloth: "#0c1010", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ka-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
