import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 廃園の昼寝部屋（x=-3.5〜3.5, z=0〜12）。布団 futon, 押入れ oshiire, オルガン organ, 出席簿 shusseki, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8b8a0");
  const wall = b.mat("#d8c8b0");
  const ceil = b.mat("#7a6a58");
  b.room("ho", [0, 0, 6.0], 7, 12, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050403"), { locked: true, interactive: false });
  b.register("futon", b.box("futon", [0.8, 0.3, 1.4], [-2.0, 0.15, 3], b.mat("#a0c0d8")));
  b.register("oshiire", b.box("oshiire", [1.8, 1.8, 0.8], [2.6, 0.9, 6], b.mat("#b8a888")));
  b.register("organ", b.box("organ", [1.0, 0.9, 0.5], [-2.8, 0.45, 8.5], b.mat("#6a4a30")));
  b.register("shusseki", b.box("shusseki", [0.3, 0.03, 0.25], [0.5, 0.8, 10], b.mat("#e8e0d0")));
  b.sign("ho-s", ["昼寝部屋", "おひるねの　じかん　しずかに　しましょう"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#907860", fg: "#fff0d8" });
  b.lamp("ho", [0, 2.4, 3.5999999999999996], "#fff0d0", 0.09, 6, true);
  b.lamp("ho", [0, 2.4, 8.399999999999999], "#fff0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ho-hito", [0.0, 0, 10.8], { ...fig, cloth: "#0a0806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ho-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
