import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 森の観察小屋（x=-3〜3, z=0〜12）。観察窓 mado4, 記録ノート note3, 殻の標本 kara, 虫かご mushi, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5a38");
  const wall = b.mat("#607048");
  const ceil = b.mat("#242e18");
  b.room("su", [0, 0, 6.0], 6, 12, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060a04"), { locked: true, interactive: false });
  b.register("mado4", b.box("mado4", [1.2, 0.9, 0.1], [-2.8, 1.5, 3], b.mat("#304828")));
  b.register("note3", b.box("note3", [0.4, 0.05, 0.3], [2.4, 0.95, 4.5], b.mat("#e0d8b8")));
  b.register("kara", b.box("kara", [0.5, 0.4, 0.5], [-2.4, 0.9, 7.5], b.mat("#a08040")));
  b.register("mushi", b.box("mushi", [0.5, 0.5, 0.5], [2.4, 0.25, 9], b.mat("#706040")));
  b.sign("su-s", ["観察小屋", "羽化　観察中"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#304828", fg: "#f0ffe0" });
  b.lamp("su", [0, 2.4, 3.5999999999999996], "#d0f0a0", 0.09, 6, true);
  b.lamp("su", [0, 2.4, 8.399999999999999], "#d0f0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kara-hito", [1.6, 0, 9.4], { ...fig, cloth: "#706030", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kara-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
