import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古い社宅の台所（x=-3〜3, z=0〜10）。換気扇 kanki, コンロ konro, 洗剤 senzai, 冷蔵庫のメモ memo, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a7458");
  const wall = b.mat("#908a70");
  const ceil = b.mat("#363020");
  b.room("kn", [0, 0, 5.0], 6, 10, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0806"), { locked: true, interactive: false });
  b.register("kanki", b.box("kanki", [0.8, 0.8, 0.4], [-2.6, 2.0, 3], b.mat("#c0b890")));
  b.register("konro", b.box("konro", [1.0, 0.3, 0.6], [2.4, 0.9, 4.5], b.mat("#303030")));
  b.register("senzai", b.box("senzai", [0.2, 0.3, 0.2], [-2.5, 0.95, 7], b.mat("#40a0c0")));
  b.register("memo", b.box("memo", [0.3, 0.3, 0.02], [2.7, 1.4, 8.5], b.mat("#f0f0a0")));
  b.sign("kn-s", ["台所", "換気扇　掃除　最終日"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#605830", fg: "#fffce0" });
  b.lamp("kn", [0, 2.3, 3.0], "#ffe8a0", 0.09, 6, true);
  b.lamp("kn", [0, 2.3, 7.0], "#ffe8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kanki-obasan", [1.6, 0, 7.8], { ...fig, cloth: "#403828", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kanki-obasan2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
