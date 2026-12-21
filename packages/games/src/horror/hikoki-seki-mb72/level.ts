import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜間飛行の機内通路（x=-1.5〜1.5, z=0〜14）。座席 seat, 荷物棚 nimotsu, ギャレーのカート cart, 非常口表示 hijoguchi, 前方ドア exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a7078");
  const wall = b.mat("#4a5058");
  const ceil = b.mat("#101418");
  b.room("ap", [0, 0, 7.0], 3, 14, 2.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 2.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010102"), { locked: true, interactive: false });
  b.register("seat", b.box("seat", [0.9, 1.0, 0.5], [-1.1, 0.5, 3.0], b.mat("#2a3a5a")));
  b.register("nimotsu", b.box("nimotsu", [1.2, 0.4, 0.6], [1.0, 1.9, 5.4], b.mat("#aab0b8")));
  b.register("cart", b.box("cart", [0.5, 1.0, 0.8], [-0.9, 0.5, 8.0], b.mat("#9aa0a8")));
  b.register("hijoguchi", b.box("hijoguchi", [0.5, 0.2, 0.1], [1.4, 2.0, 10.0], b.mat("#20a040")));
  b.sign("ap-s", ["機内", "シートベルト着用　サイン点灯中"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#101418", fg: "#c0d8f0" });
  b.lamp("ap", [0, 2.0, 4.2], "#c0d8f0", 0.09, 6, true);
  b.lamp("ap", [0, 2.0, 9.799999999999999], "#c0d8f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ap-hito", [0.0, 0, 12.4], { ...fig, cloth: "#040506", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ap-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
