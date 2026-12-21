import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 大学の研究室とサーバー室（x=-2〜2, z=0〜12）。サーバーラック server, ホワイトボード board, 実験ノート note, 非常停止ボタン stop, 研究棟の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#9aa0a0");
  const wall = b.mat("#7a8080");
  const ceil = b.mat("#181c1e");
  b.room("kn", [0, 0, 6.0], 4, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010202"), { locked: true, interactive: false });
  b.register("server", b.box("server", [0.9, 2.0, 0.8], [-1.5, 1.0, 2.4], b.mat("#303438")));
  b.register("board", b.box("board", [1.2, 0.8, 0.1], [1.9, 1.6, 4.4], b.mat("#f0f0f0")));
  b.register("note", b.box("note", [0.5, 0.1, 0.4], [-1.4, 0.9, 6.6], b.mat("#e0d8b8")));
  b.register("stop", b.box("stop", [0.2, 0.2, 0.1], [1.9, 1.4, 8.8], b.mat("#d02020")));
  b.sign("kn-s", ["研究室", "サーバー室　関係者以外　立入禁止"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#181c1e", fg: "#d8f0e8" });
  b.lamp("kn", [0, 2.5999999999999996, 3.5999999999999996], "#d8f0e8", 0.09, 6, true);
  b.lamp("kn", [0, 2.5999999999999996, 8.399999999999999], "#d8f0e8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kn-hito", [0.0, 0, 10.4], { ...fig, cloth: "#030404", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kn-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
