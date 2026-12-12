import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 居酒屋の座敷（x=-3〜3, z=0〜12）。座卓 takuj, 名簿 meibo, ビールケース kesu, 座布団の山 zabuton, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a5a40");
  const wall = b.mat("#8a6a48");
  const ceil = b.mat("#3a2a1c");
  b.room("bn", [0, 0, 6.0], 6, 12, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0806"), { locked: true, interactive: false });
  b.register("takuj", b.box("takuj", [2.2, 0.4, 1.0], [-1.2, 0.2, 4], b.mat("#5a3a20")));
  b.register("meibo", b.box("meibo", [0.4, 0.05, 0.3], [2.5, 0.95, 3], b.mat("#e0d8c0")));
  b.register("kesu", b.box("kesu", [0.5, 0.4, 0.5], [2.6, 0.2, 7], b.mat("#c04020")));
  b.register("zabuton", b.box("zabuton", [0.8, 0.6, 0.8], [-2.3, 0.3, 8], b.mat("#703040")));
  b.sign("bn-s", ["座敷", "本日貸切　二十名様"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#503020", fg: "#ffe8c8" });
  b.lamp("bn", [0, 2.5, 3.5999999999999996], "#ffb870", 0.09, 6, true);
  b.lamp("bn", [0, 2.5, 8.399999999999999], "#ffb870", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kanji-hito", [1.5, 0, 9.8], { ...fig, cloth: "#222018", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kanji-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
