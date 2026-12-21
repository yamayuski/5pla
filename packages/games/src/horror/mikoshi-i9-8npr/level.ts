import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 神輿蔵の内部（x=-2.5〜2.5, z=0〜12）。神輿 mikoshi, 担ぎ棒 bou, 法被掛け happi, 太鼓 taiko。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#584030");
  const wall = b.mat("#483020");
  const ceil = b.mat("#2c1c10");
  b.room("mk", [0, 0, 6.0], 5, 12, 4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010000"), { locked: true, interactive: false });
  b.register("mikoshi", b.box("mikoshi", [1.6, 1.6, 1.6], [0, 0.8, 4], b.mat("#c8a030")));
  b.register("bou", b.box("bou", [0.15, 0.15, 3.0], [-2.2, 0.9, 6], b.mat("#8c6a40")));
  b.register("happi", b.box("happi", [0.6, 1.2, 0.1], [2.3, 1.6, 8], b.mat("#2060a0")));
  b.register("taiko", b.box("taiko", [0.8, 0.8, 0.8], [-1.8, 0.4, 10], b.mat("#a05030")));
  b.sign("mk-s", ["神輿蔵", "神輿は　夜に　担ぐな"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#201008", fg: "#f0c060" });
  b.lamp("mk", [0, 3.8, 3.5999999999999996], "#e8b868", 0.09, 6, true);
  b.lamp("mk", [0, 3.8, 8.399999999999999], "#e8b868", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("mk-hito", [0.0, 0, 10.5], { ...fig, cloth: "#080400", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("mk-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
