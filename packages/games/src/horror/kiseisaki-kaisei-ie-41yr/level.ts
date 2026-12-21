import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 田舎の実家の客間と廊下（x=-3〜3, z=0〜12）。蚊帳 kaya, 仏壇の灯 butsudan, 扇風機 senpuki, 卓袱台 chabudai, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5e48");
  const wall = b.mat("#7a6e58");
  const ceil = b.mat("#2a2418");
  b.room("ki", [0, 0, 6.0], 6, 12, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080604"), { locked: true, interactive: false });
  b.register("kaya", b.box("kaya", [1.4, 1.2, 1.4], [-1.8, 0.6, 3], b.mat("#d8d8c8")));
  b.register("butsudan", b.box("butsudan", [0.7, 0.9, 0.4], [2.6, 0.45, 5], b.mat("#302418")));
  b.register("senpuki", b.box("senpuki", [0.4, 0.8, 0.4], [-2.5, 0.4, 7.5], b.mat("#a0b0a0")));
  b.register("chabudai", b.box("chabudai", [1.0, 0.3, 1.0], [2.0, 0.15, 9], b.mat("#704830")));
  b.sign("ki-s", ["実家", "客間　お盆　三日目"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#483820", fg: "#fff0d0" });
  b.lamp("ki", [0, 2.3, 3.5999999999999996], "#ffe0a0", 0.09, 6, true);
  b.lamp("ki", [0, 2.3, 8.399999999999999], "#ffe0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kisei-obaa", [-1.6, 0, 9.2], { ...fig, cloth: "#181410", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kisei-obaa2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
