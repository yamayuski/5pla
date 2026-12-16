import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 漁港の競り場（x=-3.5〜3.5, z=0〜12）。魚箱 sakanabako, 計量器 hakari, 競り台 seridai, 氷の山 kori, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#586870");
  const wall = b.mat("#687880");
  const ceil = b.mat("#2c3840");
  b.room("se", [0, 0, 6.0], 7, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020304"), { locked: true, interactive: false });
  b.register("sakanabako", b.box("sakanabako", [2.0, 0.6, 1.0], [-2.2, 0.3, 3.5], b.mat("#e8e8e8")));
  b.register("hakari", b.box("hakari", [0.8, 1.0, 0.6], [2.4, 0.5, 5], b.mat("#a0a8a0")));
  b.register("seridai", b.box("seridai", [1.6, 1.0, 1.0], [-2.5, 0.5, 8], b.mat("#604830")));
  b.register("kori", b.box("kori", [1.4, 0.8, 1.4], [2.4, 0.4, 9.5], b.mat("#d8f0ff")));
  b.sign("se-s", ["競り場", "本日の競り　午前四時開始　（関係者以外　立入禁止）"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#304048", fg: "#e8f8ff" });
  b.lamp("se", [0, 3.0, 3.5999999999999996], "#d0ecf8", 0.09, 6, true);
  b.lamp("se", [0, 3.0, 8.399999999999999], "#d0ecf8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("se-hito", [0.0, 0, 10.4], { ...fig, cloth: "#04080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("se-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
