import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 冬の公園の、炊き出しテント（x=-3〜3, z=0〜12）。大鍋 nabe, 配膳台 haizen, 紙コップ cup, 名簿 meibo3, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#505048");
  const wall = b.mat("#686860");
  const ceil = b.mat("#26261e");
  b.room("tk", [0, 0, 6.0], 6, 12, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#06060a"), { locked: true, interactive: false });
  b.register("nabe", b.box("nabe", [1.0, 0.8, 1.0], [-1.6, 0.4, 3], b.mat("#808890")));
  b.register("haizen", b.box("haizen", [1.8, 0.9, 0.7], [2.0, 0.45, 5], b.mat("#907850")));
  b.register("cup", b.box("cup", [0.2, 0.2, 0.2], [-2.5, 0.95, 7.5], b.mat("#f0f0f0")));
  b.register("meibo3", b.box("meibo3", [0.4, 0.05, 0.3], [2.5, 0.95, 9.5], b.mat("#d8d0b0")));
  b.sign("tk-s", ["テント", "炊き出し　二百食　午後九時"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#403828", fg: "#fff4d8" });
  b.lamp("tk", [0, 2.3, 3.5999999999999996], "#ffd890", 0.09, 6, true);
  b.lamp("tk", [0, 2.3, 8.399999999999999], "#ffd890", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("takidashi-hito", [1.6, 0, 9.8], { ...fig, cloth: "#181410", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("takidashi-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
