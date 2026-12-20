import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 郵便区分所の仕分け室（x=-3〜3, z=0〜14）。区分棚 bunrui, 宛先不明箱 fumei, 郵袋 fukuro, 消印機 keshiin, 搬入口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8a80");
  const wall = b.mat("#505048");
  const ceil = b.mat("#06080a");
  b.room("yb", [0, 0, 7.0], 6, 14, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000102"), { locked: true, interactive: false });
  b.register("bunrui", b.box("bunrui", [2.0, 1.8, 0.5], [-2.0, 0.9, 3.0], b.mat("#707068")));
  b.register("fumei", b.box("fumei", [0.9, 0.7, 0.9], [2.0, 0.35, 5.0], b.mat("#a09060")));
  b.register("fukuro", b.box("fukuro", [0.9, 0.6, 0.7], [-2.0, 0.3, 8.0], b.mat("#506070")));
  b.register("keshiin", b.box("keshiin", [1.0, 1.0, 0.8], [2.0, 0.5, 10.0], b.mat("#484840")));
  b.sign("yb-s", ["区分所", "宛先　不明　は　本日　一通　差出人　は　あなた"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#06080a", fg: "#e8f0d8" });
  b.lamp("yb", [0, 3.0, 4.2], "#e8f0d8", 0.09, 6, true);
  b.lamp("yb", [0, 3.0, 9.799999999999999], "#e8f0d8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yb-hito", [0.0, 0, 12.2], { ...fig, cloth: "#010200", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yb-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
