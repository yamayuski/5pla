import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 公民館の小さな影絵小屋（x=-2〜2, z=0〜9）。白い幕 maku, ランプ ranpu, 人形箱 hako, 演目の貼り紙 harigami, 楽屋口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5a48");
  const wall = b.mat("#4a3e30");
  const ceil = b.mat("#1e1810");
  b.room("kg", [0, 0, 4.5], 4, 9, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030201"), { locked: true, interactive: false });
  b.register("maku", b.box("maku", [2.8, 1.6, 0.1], [0, 1.2, 8.4], b.mat("#f0e8d0")));
  b.register("ranpu", b.box("ranpu", [0.4, 0.5, 0.4], [-1.5, 0.4, 5.0], b.mat("#e8a030")));
  b.register("hako", b.box("hako", [0.9, 0.4, 0.6], [1.3, 0.2, 3.0], b.mat("#5a4028")));
  b.register("harigami", b.box("harigami", [0.7, 0.9, 0.1], [-1.9, 1.5, 2.4], b.mat("#d8d0b0")));
  b.sign("kg-s", ["小屋", "本日の演目　ひとり　を　お楽しみください"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#1e1810", fg: "#ffd890" });
  b.lamp("kg", [0, 2.4, 2.6999999999999997], "#ffd890", 0.09, 6, true);
  b.lamp("kg", [0, 2.4, 6.3], "#ffd890", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kg-hito", [0.0, 0, 7.4], { ...fig, cloth: "#060402", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kg-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
