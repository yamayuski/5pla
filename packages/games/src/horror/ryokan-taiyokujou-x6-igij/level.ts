import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 露天風呂（x=-3.5〜3.5, z=0〜12）。湯船 yubune, 脱衣籠 datsuikago, 手桶 teoke, 灯籠 tourou, 脱衣所の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6050");
  const wall = b.mat("#7a7060");
  const ceil = b.mat("#302820");
  b.room("rt", [0, 0, 6.0], 7, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020204"), { locked: true, interactive: false });
  b.register("yubune", b.box("yubune", [3.0, 0.3, 3.0], [-1.0, 0.15, 5.0], b.mat("#4a6a7a")));
  b.register("datsuikago", b.box("datsuikago", [0.6, 0.3, 0.4], [2.8, 0.3, 2.5], b.mat("#a08050")));
  b.register("teoke", b.box("teoke", [0.3, 0.2, 0.3], [3.0, 0.1, 7.0], b.mat("#c0a070")));
  b.register("tourou", b.box("tourou", [0.4, 1.0, 0.4], [-3.0, 0.5, 9.5], b.mat("#606060")));
  b.sign("rt-s", ["貸切風呂", "本日　貸切　（先客　無し）"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#503820", fg: "#f8ecd0" });
  b.lamp("rt", [0, 2.8, 3.5999999999999996], "#ffc890", 0.09, 6, true);
  b.lamp("rt", [0, 2.8, 8.399999999999999], "#ffc890", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("rt-hito", [0.0, 0, 10.4], { ...fig, cloth: "#060a0e", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("rt-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
