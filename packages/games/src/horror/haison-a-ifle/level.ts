import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 廃村の路地と空き家の玄関（x=-2〜2, z=0〜12）。回覧板 kairan, 古い井戸 ido, 郵便受け post, 祠 hokora, 村はずれの道 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5648");
  const wall = b.mat("#3a3a2e");
  const ceil = b.mat("#0a0c08");
  b.room("hs3", [0, 0, 6.0], 4, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000200"), { locked: true, interactive: false });
  b.register("kairan", b.box("kairan", [0.4, 0.05, 0.3], [-1.6, 0.9, 2.6], b.mat("#c8b878")));
  b.register("ido", b.box("ido", [1.0, 0.7, 1.0], [1.3, 0.35, 5.0], b.mat("#6a665a")));
  b.register("post", b.box("post", [0.3, 0.5, 0.2], [-1.8, 1.2, 7.0], b.mat("#704030")));
  b.register("hokora", b.box("hokora", [0.8, 0.8, 0.6], [1.4, 0.4, 9.0], b.mat("#6a5a40")));
  b.sign("hs3-s", ["路地", "本日の　お知らせ　全戸　必読"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#0a0c08", fg: "#d8e0b8" });
  b.lamp("hs3", [0, 2.8, 3.5999999999999996], "#d8e0b8", 0.09, 6, true);
  b.lamp("hs3", [0, 2.8, 8.399999999999999], "#d8e0b8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hs3-hito", [0.0, 0, 10.4], { ...fig, cloth: "#020301", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hs3-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
