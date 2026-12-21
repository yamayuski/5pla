import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 町の体育館の避難所（x=-3.5〜3.5, z=0〜13）。名簿机 meibo, 毛布の山 moufu, 備蓄倉庫 bichiku, 非常灯 hijotou, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b0a890");
  const wall = b.mat("#c0b8a0");
  const ceil = b.mat("#605848");
  b.room("hg", [0, 0, 6.5], 7, 13, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040404"), { locked: true, interactive: false });
  b.register("meibo", b.box("meibo", [1.2, 0.8, 0.6], [-2.4, 0.4, 2.5], b.mat("#a08860")));
  b.register("moufu", b.box("moufu", [1.6, 0.5, 1.2], [2.2, 0.25, 5], b.mat("#586878")));
  b.register("bichiku", b.box("bichiku", [1.0, 1.8, 0.5], [-3.0, 0.9, 8], b.mat("#707870")));
  b.register("hijotou", b.box("hijotou", [0.4, 0.2, 0.1], [3.3, 2.5, 10], b.mat("#40c060")));
  b.sign("hg-s", ["避難所", "避難者名簿　未記入の方は　記入してください"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#506040", fg: "#f0ffe0" });
  b.lamp("hg", [0, 3.8, 3.9], "#ffe8b8", 0.09, 6, true);
  b.lamp("hg", [0, 3.8, 9.1], "#ffe8b8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hg-hito", [0.0, 0, 11.8], { ...fig, cloth: "#080806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hg-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
