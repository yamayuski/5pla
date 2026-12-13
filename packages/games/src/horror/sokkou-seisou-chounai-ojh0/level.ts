import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 住宅街の路地と、町内会の倉庫（x=-3〜3, z=0〜12）。側溝の蓋 futa, 熊手 kumade, 町内の地図 chizu2, 軍手 gunte, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#505048");
  const wall = b.mat("#686860");
  const ceil = b.mat("#24241c");
  b.room("sg2", [0, 0, 6.0], 6, 12, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060604"), { locked: true, interactive: false });
  b.register("futa", b.box("futa", [1.4, 0.08, 0.5], [-1.8, 0.04, 3], b.mat("#606060")));
  b.register("kumade", b.box("kumade", [0.1, 1.4, 0.5], [2.7, 0.7, 5], b.mat("#706040")));
  b.register("chizu2", b.box("chizu2", [0.5, 0.05, 0.4], [-2.5, 0.95, 7.5], b.mat("#d8d0b0")));
  b.register("gunte", b.box("gunte", [0.3, 0.1, 0.2], [2.5, 0.95, 9], b.mat("#d0c080")));
  b.sign("sg2-s", ["町内倉庫", "側溝　清掃　全三十枚"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#383828", fg: "#f0f0d0" });
  b.lamp("sg2", [0, 2.4, 3.5999999999999996], "#d0d0a0", 0.09, 6, true);
  b.lamp("sg2", [0, 2.4, 8.399999999999999], "#d0d0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sokko-kodomo", [1.6, 0, 9.4], { ...fig, cloth: "#101010", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sokko-kodomo2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
