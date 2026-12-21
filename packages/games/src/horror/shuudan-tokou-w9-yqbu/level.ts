import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 住宅街の通学路（x=-2〜2, z=0〜16）。見守り旗 hata, カーブミラー mirror, 横断歩道 oudan, ポスト post, 学校の門 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8a80");
  const wall = b.mat("#9a9a90");
  const ceil = b.mat("#4a4a40");
  b.room("st", [0, 0, 8.0], 4, 16, 5.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 5.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030303"), { locked: true, interactive: false });
  b.register("hata", b.box("hata", [0.1, 1.4, 0.1], [-1.5, 0.7, 3], b.mat("#e0c020")));
  b.register("mirror", b.box("mirror", [0.5, 0.5, 0.1], [1.8, 2.2, 7], b.mat("#c0d0e0")));
  b.register("oudan", b.box("oudan", [3.0, 0.02, 1.2], [0.0, 0.01, 10], b.mat("#e0e0e0")));
  b.register("post", b.box("post", [0.4, 1.0, 0.4], [-1.6, 0.5, 13], b.mat("#c02020")));
  b.sign("st-s", ["通学路", "通学路　ここから　子ども優先"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#a08010", fg: "#fff8d0" });
  b.lamp("st", [0, 4.8, 4.8], "#fff0b0", 0.09, 6, true);
  b.lamp("st", [0, 4.8, 11.2], "#fff0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("st-hito", [0.0, 0, 14.6], { ...fig, cloth: "#0a0a08", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("st-hito2", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
