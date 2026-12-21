import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 治験施設の個室と廊下（x=-2〜2, z=0〜10）。ベッド bed, 点滴スタンド tenteki, 体温計の台 taion, 同意書 doui, 廊下への扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8d0d0");
  const wall = b.mat("#a8b4b4");
  const ceil = b.mat("#4a5454");
  b.room("ck", [0, 0, 5.0], 4, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020404"), { locked: true, interactive: false });
  b.register("bed", b.box("bed", [1.0, 0.5, 2.0], [-1.0, 0.25, 3.2], b.mat("#e0e8e8")));
  b.register("tenteki", b.box("tenteki", [0.2, 1.8, 0.2], [1.4, 0.9, 4.6], b.mat("#c0c8c8")));
  b.register("taion", b.box("taion", [0.4, 0.3, 0.4], [-1.6, 0.9, 6.4], b.mat("#808888")));
  b.register("doui", b.box("doui", [0.5, 0.7, 0.1], [1.8, 1.4, 8.0], b.mat("#f0f0e8")));
  b.sign("ck-s", ["個室", "被験者は　巡回時間まで　動かないでください"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#4a5454", fg: "#f0ffff" });
  b.lamp("ck", [0, 2.4, 3.0], "#f0ffff", 0.09, 6, true);
  b.lamp("ck", [0, 2.4, 7.0], "#f0ffff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ck-hito", [0.0, 0, 8.6], { ...fig, cloth: "#070808", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ck-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
