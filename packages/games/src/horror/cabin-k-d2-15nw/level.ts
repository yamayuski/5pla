import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山小屋の居間と寝室（x=-2.5〜2.5, z=0〜12）。記帳ノート note, 薪ストーブ stove, 二段ベッド bed2, 登山靴 kutsu, 小屋の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#605840");
  const wall = b.mat("#706850");
  const ceil = b.mat("#282418");
  b.room("ck", [0, 0, 6.0], 5, 12, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("note", b.box("note", [0.4, 0.1, 0.3], [-2.0, 0.9, 3], b.mat("#e0d8c0")));
  b.register("stove", b.box("stove", [0.6, 0.9, 0.6], [2.0, 0.45, 5], b.mat("#303030")));
  b.register("bed2", b.box("bed2", [1.0, 1.6, 1.8], [-1.8, 0.8, 8], b.mat("#705840")));
  b.register("kutsu", b.box("kutsu", [0.4, 0.2, 0.3], [1.8, 0.1, 10], b.mat("#503820")));
  b.sign("ck-s", ["山小屋", "避難者は　記帳を　忘れずに"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#302818", fg: "#f8e8b8" });
  b.lamp("ck", [0, 2.4, 3.5999999999999996], "#f0d8a0", 0.09, 6, true);
  b.lamp("ck", [0, 2.4, 8.399999999999999], "#f0d8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ck-hito", [0.0, 0, 10.4], { ...fig, cloth: "#050403", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ck-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
