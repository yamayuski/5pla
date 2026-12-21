import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 合宿所の廊下と練習室（x=-2〜2, z=0〜12）。譜面台 fudai, ピアノ piano, 楽器ケース case, 掲示 keiji, 食堂への扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a09880");
  const wall = b.mat("#6a5a44");
  const ceil = b.mat("#b8b0a0");
  b.room("gr", [0, 0, 6.0], 4, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030302"), { locked: true, interactive: false });
  b.register("fudai", b.box("fudai", [0.5, 1.2, 0.4], [-1.2, 0.6, 3], b.mat("#303030")));
  b.register("piano", b.box("piano", [1.4, 1.2, 0.6], [1.2, 0.6, 5], b.mat("#101010")));
  b.register("case", b.box("case", [1.0, 0.3, 0.4], [-1.2, 0.15, 8], b.mat("#503020")));
  b.register("keiji", b.box("keiji", [0.6, 0.5, 0.05], [1.95, 1.5, 9.5], b.mat("#f0f0e0")));
  b.sign("gr-s", ["練習室", "夜間練習　二十二時まで　　消灯厳守"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#503020", fg: "#fff0d0" });
  b.lamp("gr", [0, 2.5999999999999996, 3.5999999999999996], "#fff0c8", 0.09, 6, true);
  b.lamp("gr", [0, 2.5999999999999996, 8.399999999999999], "#fff0c8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("gr-hito", [0.0, 0, 10.6], { ...fig, cloth: "#08080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("gr-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
