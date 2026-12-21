import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 助産院の廊下と病室（x=-1.5〜1.5, z=0〜12）。ナースステーション station, 保育器 hoikuki, 分娩台 bunben, 産後の病室の扉 sango, 非常口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#e0d0c8");
  const wall = b.mat("#e8d8d0");
  const ceil = b.mat("#8a7a70");
  b.room("js", [0, 0, 6.0], 3, 12, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030303"), { locked: true, interactive: false });
  b.register("station", b.box("station", [1.0, 0.9, 0.6], [-1.0, 0.45, 2], b.mat("#d8d0c8")));
  b.register("hoikuki", b.box("hoikuki", [0.7, 0.8, 0.5], [1.0, 0.4, 5], b.mat("#e0e8f0")));
  b.register("bunben", b.box("bunben", [0.8, 0.9, 1.4], [-0.9, 0.45, 8], b.mat("#c0a8a0")));
  b.register("sango", b.box("sango", [0.2, 0.2, 0.2], [1.3, 1.2, 10], b.mat("#e0d0c0")));
  b.sign("js-s", ["産後室", "面会時間　終了　（ご家族の方も　ご遠慮ください）"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#a05060", fg: "#fff0f0" });
  b.lamp("js", [0, 2.4, 3.5999999999999996], "#fff0e8", 0.09, 6, true);
  b.lamp("js", [0, 2.4, 8.399999999999999], "#fff0e8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("js-hito", [0.0, 0, 10.4], { ...fig, cloth: "#0a0606", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("js-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
