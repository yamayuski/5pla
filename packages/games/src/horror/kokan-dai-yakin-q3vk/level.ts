import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 旧電話局の交換室（x=-3〜3, z=0〜12）。交換台 kokandai, 接続コード cord, 通話記録簿 kiroku, 受話器 juwaki, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5040");
  const wall = b.mat("#5a604a");
  const ceil = b.mat("#1c2014");
  b.room("kd", [0, 0, 6.0], 6, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060804"), { locked: true, interactive: false });
  b.register("kokandai", b.box("kokandai", [1.6, 1.0, 0.5], [-1.8, 0.5, 3], b.mat("#503820")));
  b.register("cord", b.box("cord", [0.1, 0.1, 1.0], [2.5, 1.0, 5], b.mat("#c0a040")));
  b.register("kiroku", b.box("kiroku", [0.5, 0.05, 0.4], [-2.4, 0.9, 7.5], b.mat("#d8d0b0")));
  b.register("juwaki", b.box("juwaki", [0.12, 0.12, 0.3], [2.5, 1.0, 9.5], b.mat("#202020")));
  b.sign("kd-s", ["交換室", "現在の通話　〇〇件"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#303828", fg: "#f0f8d0" });
  b.lamp("kd", [0, 2.5999999999999996, 3.5999999999999996], "#e0e8b8", 0.09, 6, true);
  b.lamp("kd", [0, 2.5999999999999996, 8.399999999999999], "#e0e8b8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kokan-hito", [-1.7, 0, 9.0], { ...fig, cloth: "#10140c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kokan-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
