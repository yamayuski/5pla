import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 醤油蔵の仕込み場（x=-3〜3, z=0〜12）。仕込み樽 taru, 櫂 kai, 温度計 ondo, 蔵の小窓 mado4, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a3a28");
  const wall = b.mat("#6a5640");
  const ceil = b.mat("#2a2018");
  b.room("sy", [0, 0, 6.0], 6, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0806"), { locked: true, interactive: false });
  b.register("taru", b.box("taru", [1.2, 1.4, 1.2], [-2.2, 0.7, 3], b.mat("#503820")));
  b.register("kai", b.box("kai", [0.15, 2.0, 0.15], [2.6, 1.0, 4], b.mat("#a08050")));
  b.register("ondo", b.box("ondo", [0.3, 0.5, 0.1], [-2.8, 1.5, 7], b.mat("#d0d0c0")));
  b.register("mado4", b.box("mado4", [0.9, 0.8, 0.1], [2.8, 1.6, 9], b.mat("#201810")));
  b.sign("sy-s", ["仕込み蔵", "櫂入れ　三回"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#3a2a1a", fg: "#f0d8a0" });
  b.lamp("sy", [0, 3.0, 3.5999999999999996], "#e8c880", 0.09, 6, true);
  b.lamp("sy", [0, 3.0, 8.399999999999999], "#e8c880", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("moromi-hito", [1.8, 0, 9.6], { ...fig, cloth: "#1a1008", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("moromi-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
