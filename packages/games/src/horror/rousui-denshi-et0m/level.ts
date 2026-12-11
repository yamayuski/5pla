import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 旧電話交換局の機械室（x=-3〜3, z=0〜12）。交換機 koukan、配線盤 haisen、受話器 juwaki、保守日誌 hoshu、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5058");
  const wall = b.mat("#6a7078");
  const ceil = b.mat("#30363e");
  b.room("rd", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#101418"), { locked: true, interactive: false });
  b.register("koukan", b.box("koukan", [2.4, 2.0, 0.6], [-1.8, 1.0, 3.5], b.mat("#505860")));
  b.register("haisen", b.box("haisen", [1.4, 1.6, 0.3], [2.7, 0.8, 6], b.mat("#303840")));
  b.register("juwaki", b.box("juwaki", [0.3, 0.1, 0.1], [0.5, 0.9, 5], b.mat("#202020")));
  b.register("hoshu", b.box("hoshu", [0.4, 0.04, 0.3], [2.4, 0.95, 9], b.mat("#e0d8c0")));
  b.sign("rd-s", ["機械室", "回線　全て切断済"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#2080c0", fg: "#ffffff" });
  b.lamp("rd", [0, 2.8, 3.5999999999999996], "#80d0ff", 0.09, 6, true);
  b.lamp("rd", [0, 2.8, 8.399999999999999], "#80d0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kyoku", [1.6, 0, 10.4], { ...fig, cloth: "#404850", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kyoku2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
