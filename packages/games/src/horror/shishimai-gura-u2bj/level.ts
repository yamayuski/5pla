import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 神社の道具蔵（x=-3〜3, z=0〜12）。獅子頭の棚 shishi, 胴幕の箱 dohmaku, 笛と太鼓 fue, 祭礼の帳面 sairei, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#584838");
  const wall = b.mat("#6c5844");
  const ceil = b.mat("#2c2018");
  b.room("sm3", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0604"), { locked: true, interactive: false });
  b.register("shishi", b.box("shishi", [0.5, 1.8, 2.2], [-2.7, 0.9, 4], b.mat("#4a3020")));
  b.register("dohmaku", b.box("dohmaku", [0.9, 0.6, 0.6], [2.3, 0.3, 4.5], b.mat("#802020")));
  b.register("fue", b.box("fue", [0.5, 0.5, 0.5], [-2.3, 0.25, 8.5], b.mat("#a07040")));
  b.register("sairei", b.box("sairei", [0.4, 0.05, 0.3], [2.4, 0.95, 9.5], b.mat("#d8d0b0")));
  b.sign("sm3-s", ["道具蔵", "祭礼　翌日　片付け"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#603028", fg: "#ffe8d0" });
  b.lamp("sm3", [0, 2.8, 3.5999999999999996], "#ffc880", 0.09, 6, true);
  b.lamp("sm3", [0, 2.8, 8.399999999999999], "#ffc880", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shishi-hito", [1.5, 0, 9.8], { ...fig, cloth: "#1c1010", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shishi-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
