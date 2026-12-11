import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 寝台列車の食堂車（x=-3〜3, z=0〜12）。テーブル table5, 厨房カウンター chubo, 車窓 sha-so, メニュー menu2, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a3a2a");
  const wall = b.mat("#8a5a40");
  const ceil = b.mat("#3a1c10");
  b.room("sd", [0, 0, 6.0], 6, 12, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#100804"), { locked: true, interactive: false });
  b.register("table5", b.box("table5", [1.0, 0.75, 1.0], [-1.8, 0.38, 4], b.mat("#e8dcc0")));
  b.register("chubo", b.box("chubo", [1.4, 1.0, 0.6], [2.2, 0.5, 3], b.mat("#808078")));
  b.register("sha-so", b.box("sha-so", [0.05, 1.0, 2.4], [-2.95, 1.5, 7], b.mat("#102038")));
  b.register("menu2", b.box("menu2", [0.4, 0.05, 0.3], [-1.8, 0.78, 4], b.mat("#f0e8c8")));
  b.sign("sd-s", ["食堂車", "ラストオーダー　二十二時"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#7a3a20", fg: "#fff0d0" });
  b.lamp("sd", [0, 2.4, 3.5999999999999996], "#ffd098", 0.09, 6, true);
  b.lamp("sd", [0, 2.4, 8.399999999999999], "#ffd098", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kyaku7", [1.6, 0, 9.2], { ...fig, cloth: "#3a2c24", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kyaku8", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
