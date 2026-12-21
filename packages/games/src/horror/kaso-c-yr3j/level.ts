import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 火葬場の待合ロビーと廊下（x=-3〜3, z=0〜12）。ブザー盤 buzzer, 番号表示 hyoji, 供花台 kyoka, 自販機 jihan, 玄関 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8c4b8");
  const wall = b.mat("#a8a498");
  const ceil = b.mat("#3a3830");
  b.room("ks", [0, 0, 6.0], 6, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020201"), { locked: true, interactive: false });
  b.register("buzzer", b.box("buzzer", [0.6, 0.5, 0.2], [-2.4, 1.2, 2.6], b.mat("#303030")));
  b.register("hyoji", b.box("hyoji", [1.4, 0.5, 0.2], [0.0, 2.4, 6.0], b.mat("#101010")));
  b.register("kyoka", b.box("kyoka", [0.8, 0.9, 0.8], [2.2, 0.45, 4.4], b.mat("#d8d0c0")));
  b.register("jihan", b.box("jihan", [0.8, 1.8, 0.7], [-2.2, 0.9, 8.2], b.mat("#506070")));
  b.sign("ks-s", ["ロビー", "お待ちの間　静粛に　お願いいたします"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#3a3830", fg: "#f0ecd8" });
  b.lamp("ks", [0, 3.0, 3.5999999999999996], "#f0ecd8", 0.09, 6, true);
  b.lamp("ks", [0, 3.0, 8.399999999999999], "#f0ecd8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ks-hito", [0.0, 0, 10.4], { ...fig, cloth: "#030302", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ks-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
