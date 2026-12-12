import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 雪山の山小屋の通信室（x=-2.5〜2.5, z=0〜12）。無線機 musen, ストーブ stove2, 登山名簿 meibo, 窓 mado4, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5a48");
  const wall = b.mat("#4a3a28");
  const ceil = b.mat("#5a4a38");
  b.room("sn", [0, 0, 6.0], 5, 12, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040404"), { locked: true, interactive: false });
  b.register("musen", b.box("musen", [0.8, 0.6, 0.5], [-1.5, 0.9, 3.5], b.mat("#3a3a3a")));
  b.register("stove2", b.box("stove2", [0.6, 0.9, 0.6], [1.5, 0.45, 5.5], b.mat("#2a2a2a")));
  b.register("meibo", b.box("meibo", [0.5, 0.05, 0.4], [-1.8, 0.95, 8], b.mat("#e0d8c0")));
  b.register("mado4", b.box("mado4", [1.2, 1.0, 0.1], [1.5, 1.5, 10.5], b.mat("#c0d0e0")));
  b.sign("sn-s", ["通信室", "入山届　提出箱"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#6a5a3a", fg: "#f0e0b0" });
  b.lamp("sn", [0, 2.4, 3.5999999999999996], "#f0c080", 0.09, 6, true);
  b.lamp("sn", [0, 2.4, 8.399999999999999], "#f0c080", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sounan", [0, 0, 9.6], { ...fig, cloth: "#e0e0e8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sounan2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
