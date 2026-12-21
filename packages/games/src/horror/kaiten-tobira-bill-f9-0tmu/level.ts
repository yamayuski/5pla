import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** オフィスビルのロビー（x=-3.5〜3.5, z=0〜12）。回転扉 kaiten, 受付 uketsuke, 案内板 annai, 観葉植物 shokubutsu, 夜間出入口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a7a80");
  const wall = b.mat("#8a8a90");
  const ceil = b.mat("#3c3c44");
  b.room("kt2", [0, 0, 6.0], 7, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030304"), { locked: true, interactive: false });
  b.register("kaiten", b.box("kaiten", [1.6, 2.4, 0.3], [0, 1.2, 2.5], b.mat("#a0b0c0")));
  b.register("uketsuke", b.box("uketsuke", [2.0, 1.0, 0.7], [-2.2, 0.5, 5], b.mat("#807870")));
  b.register("annai", b.box("annai", [1.0, 1.6, 0.1], [2.9, 1.4, 7], b.mat("#d0d0c8")));
  b.register("shokubutsu", b.box("shokubutsu", [0.5, 1.2, 0.5], [-2.8, 0.6, 9], b.mat("#305830")));
  b.sign("kt2-s", ["ロビー", "夜間出入口　（社員証を　お持ちでない方は　入館できません）"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#404048", fg: "#f0f4ff" });
  b.lamp("kt2", [0, 3.1999999999999997, 3.5999999999999996], "#e8f0ff", 0.09, 6, true);
  b.lamp("kt2", [0, 3.1999999999999997, 8.399999999999999], "#e8f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kt2-hito", [0.0, 0, 10.6], { ...fig, cloth: "#06060a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kt2-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
