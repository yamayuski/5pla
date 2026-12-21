import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** クリーニング工場の仕上げ場（x=-3〜3, z=0〜12）。ハンガーコンベア conveyor, プレス機 press, 預かり票 azukari, 洗濯機 sentaku, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a9088");
  const wall = b.mat("#aab0a8");
  const ceil = b.mat("#6a7068");
  b.room("sn", [0, 0, 6.0], 6, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#121614"), { locked: true, interactive: false });
  b.register("conveyor", b.box("conveyor", [0.2, 0.2, 6.0], [0, 2.4, 6], b.mat("#9a9aa0")));
  b.register("press", b.box("press", [1.0, 1.0, 0.8], [-2.2, 0.5, 4], b.mat("#7a8088")));
  b.register("azukari", b.box("azukari", [0.4, 0.05, 0.3], [2.4, 0.95, 3.5], b.mat("#f0e8d0")));
  b.register("sentaku", b.box("sentaku", [1.0, 1.4, 1.0], [2.3, 0.7, 8], b.mat("#b0b8b8")));
  b.sign("sn-s", ["仕上げ場", "預かり品　お渡し前検品"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#3a7a8a", fg: "#ffffff" });
  b.lamp("sn", [0, 3.0, 3.5999999999999996], "#f0fff8", 0.09, 6, true);
  b.lamp("sn", [0, 3.0, 8.399999999999999], "#f0fff8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("fuku", [-1.8, 0, 9.6], { ...fig, cloth: "#202024", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("fuku2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
