import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の住宅街の路地と屋台（x=-3〜3, z=0〜12）。屋台 yatai, 石焼き釜 kama2, 呼び込みスピーカー spk, 電柱 denchu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a3a44");
  const wall = b.mat("#545462");
  const ceil = b.mat("#242430");
  b.room("ii", [0, 0, 6.0], 6, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#06060a"), { locked: true, interactive: false });
  b.register("yatai", b.box("yatai", [1.4, 1.4, 1.0], [-2.0, 0.7, 4], b.mat("#8a4a20")));
  b.register("kama2", b.box("kama2", [0.6, 0.7, 0.6], [2.4, 0.35, 4], b.mat("#303030")));
  b.register("spk", b.box("spk", [0.4, 0.4, 0.3], [-2.6, 1.7, 8], b.mat("#404040")));
  b.register("denchu", b.box("denchu", [0.3, 3.0, 0.3], [2.8, 1.5, 8.5], b.mat("#6a5a40")));
  b.sign("ii-s", ["路地", "焼き芋　あります"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#c06020", fg: "#ffffff" });
  b.lamp("ii", [0, 3.1999999999999997, 3.5999999999999996], "#ffb860", 0.09, 6, true);
  b.lamp("ii", [0, 3.1999999999999997, 8.399999999999999], "#ffb860", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("uriko", [1.6, 0, 9.8], { ...fig, cloth: "#303040", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("uriko2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
