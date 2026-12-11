import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 図書館の閉架書庫（x=-3〜3, z=0〜12）。返却ポスト post4、書架 shoka、カウンター counterL、貸出機 kashidashi、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7a60");
  const wall = b.mat("#aa9a7c");
  const ceil = b.mat("#584a34");
  b.room("tsh", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#140e08"), { locked: true, interactive: false });
  b.register("post4", b.box("post4", [0.6, 0.9, 0.4], [-2.5, 0.45, 2.5], b.mat("#406850")));
  b.register("shoka", b.box("shoka", [0.5, 2.2, 4.0], [-2.5, 1.1, 6.5], b.mat("#6a5030")));
  b.register("counterL", b.box("counterL", [2.0, 1.0, 0.6], [1.5, 0.5, 4], b.mat("#a08868")));
  b.register("kashidashi", b.box("kashidashi", [0.5, 1.2, 0.4], [2.6, 0.6, 8], b.mat("#707880")));
  b.sign("tsh-s", ["図書館", "閉館　　延滞本は　ポストへ"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#406850", fg: "#ffffff" });
  b.lamp("tsh", [0, 2.8, 3.5999999999999996], "#ffe8b0", 0.09, 6, true);
  b.lamp("tsh", [0, 2.8, 8.399999999999999], "#ffe8b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shisho", [1.4, 0, 9.4], { ...fig, cloth: "#403830", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shisho2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
