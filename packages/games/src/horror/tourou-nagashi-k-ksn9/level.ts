import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の河原の灯籠流し会場（x=-3〜3, z=0〜12）。灯籠の山 tourou, 受付机 uketsuke、名簿 meibo5、川面 kawa、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#2c3830");
  const wall = b.mat("#3c4c44");
  const ceil = b.mat("#1c2824");
  b.room("tr", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0c1410"), { locked: true, interactive: false });
  b.register("tourou", b.box("tourou", [1.6, 0.6, 0.8], [-2.0, 0.3, 3], b.mat("#e8d8a0")));
  b.register("uketsuke", b.box("uketsuke", [1.4, 0.9, 0.6], [2.0, 0.45, 4.5], b.mat("#7a5a38")));
  b.register("meibo5", b.box("meibo5", [0.4, 0.04, 0.3], [2.0, 0.95, 4.4], b.mat("#e8e0c8")));
  b.register("kawa", b.box("kawa", [5.0, 0.1, 3.0], [0, 0.05, 10], b.mat("#101820")));
  b.sign("tr-s", ["灯籠流し", "受付　本日限り"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#e0c890", fg: "#402010" });
  b.lamp("tr", [0, 2.8, 3.5999999999999996], "#e8c878", 0.09, 6, true);
  b.lamp("tr", [0, 2.8, 8.399999999999999], "#e8c878", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sendou", [-1.6, 0, 9.0], { ...fig, cloth: "#403830", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ohaguro", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
