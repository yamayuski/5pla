import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 旧街道の関所跡の番所（x=-3〜3, z=0〜12）。通行手形の箱 tegata, 木戸 kido, 提灯 chochin3, 番所の帳面 bansho, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#585048");
  const wall = b.mat("#6e645a");
  const ceil = b.mat("#28201a");
  b.room("sk", [0, 0, 6.0], 6, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060404"), { locked: true, interactive: false });
  b.register("tegata", b.box("tegata", [0.6, 0.3, 0.4], [-2.4, 0.95, 3], b.mat("#806040")));
  b.register("kido", b.box("kido", [1.6, 1.8, 0.2], [2.0, 0.9, 5.2], b.mat("#604830")));
  b.register("chochin3", b.box("chochin3", [0.4, 0.5, 0.4], [-2.5, 1.8, 8], b.mat("#e0c080")));
  b.register("bansho", b.box("bansho", [0.4, 0.05, 0.3], [2.5, 0.95, 9.5], b.mat("#d8d0b0")));
  b.sign("sk-s", ["番所", "通行　手形　改め"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#403020", fg: "#ffe8c0" });
  b.lamp("sk", [0, 2.5999999999999996, 3.5999999999999996], "#ffc880", 0.09, 6, true);
  b.lamp("sk", [0, 2.5999999999999996, 8.399999999999999], "#ffc880", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sekisho-ronin", [-1.6, 0, 9.6], { ...fig, cloth: "#181410", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sekisho-ronin2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
