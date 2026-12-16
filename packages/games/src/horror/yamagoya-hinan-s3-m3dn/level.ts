import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 雪山の避難小屋（x=-2.5〜2.5, z=0〜9）。薪ストーブ sutobu, 薪 maki, 窓 mado, 小屋ノート note, 扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#585048");
  const wall = b.mat("#686058");
  const ceil = b.mat("#2c2820");
  b.room("yg", [0, 0, 4.5], 5, 9, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020201"), { locked: true, interactive: false });
  b.register("sutobu", b.box("sutobu", [0.7, 1.0, 0.7], [-1.6, 0.5, 3], b.mat("#403830")));
  b.register("maki", b.box("maki", [0.8, 0.5, 0.5], [1.8, 0.25, 4.5], b.mat("#704828")));
  b.register("mado", b.box("mado", [0.9, 0.8, 0.05], [-2.4, 1.4, 6], b.mat("#c0d0e0")));
  b.register("note", b.box("note", [0.3, 0.05, 0.2], [1.8, 0.8, 7.5], b.mat("#c0b890")));
  b.sign("yg-s", ["避難小屋", "火の始末　厳重に　（薪は　一晩　三本まで）"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#383028", fg: "#ffe0b0" });
  b.lamp("yg", [0, 2.1999999999999997, 2.6999999999999997], "#ffb868", 0.09, 6, true);
  b.lamp("yg", [0, 2.1999999999999997, 6.3], "#ffb868", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yg-hito", [0.0, 0, 7.8], { ...fig, cloth: "#06060a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yg-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
