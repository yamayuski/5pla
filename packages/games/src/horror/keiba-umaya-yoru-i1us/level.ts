import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 厩舎の通路（x=-2〜2, z=0〜11）。馬房札 fuda12、飼い葉桶 kaiba、蹄鉄 teitetsu、鐘 kane9、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#584830");
  const wall = b.mat("#785e40");
  const ceil = b.mat("#443420");
  b.room("um", [0, 0, 5.5], 4, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#1c1408"), { locked: true, interactive: false });
  b.register("fuda12", b.box("fuda12", [0.5, 0.35, 0.05], [-1.9, 1.5, 4], b.mat("#e8d8b0")));
  b.register("kaiba", b.box("kaiba", [0.8, 0.4, 0.5], [1.7, 0.2, 6], b.mat("#806040")));
  b.register("teitetsu", b.box("teitetsu", [0.3, 0.05, 0.3], [-0.6, 0.03, 7.5], b.mat("#606060")));
  b.register("kane9", b.cylinder("kane9", 0.15, 0.3, [0, 2.3, 10.5], b.mat("#b08840")));
  b.sign("um-s", ["馬房　十二", "夜間巡回"], [0.7, 0.35], [0, 2.4, 10.9], Math.PI, { bg: "#483820", fg: "#f0d8a8" });
  b.lamp("um", [0, 2.5, 3], "#e8c890", 0.1, 5, true);
  b.lamp("um", [0, 2.5, 8], "#d8b880", 0.08, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kyuumu", [1.3, 0, 9.4], { ...fig, cloth: "#302418", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kyuumu2", [0, 0, 10.2], { ...fig, cloth: "#100c06", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
