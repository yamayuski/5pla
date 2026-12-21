import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ハンバーガー店の厨房兼窓口（x=-3〜3, z=0〜10）。インカム incom, レジ register, 受け渡し窓 mado, モニター monitor, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8470");
  const wall = b.mat("#9a947e");
  const ceil = b.mat("#3a3830");
  b.room("dt", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0a08"), { locked: true, interactive: false });
  b.register("incom", b.box("incom", [0.3, 0.3, 0.15], [-2.4, 1.2, 3], b.mat("#404040")));
  b.register("register", b.box("register", [0.6, 0.4, 0.5], [2.2, 0.9, 4.8], b.mat("#c8c0b0")));
  b.register("mado", b.box("mado", [1.0, 0.8, 0.1], [-2.9, 1.5, 6.5], b.mat("#202428")));
  b.register("monitor", b.box("monitor", [0.7, 0.5, 0.1], [2.9, 1.7, 8.5], b.mat("#102018")));
  b.sign("dt-s", ["店内", "ドライブスルー　二十四時間"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#5a4a20", fg: "#fff4d0" });
  b.lamp("dt", [0, 2.4, 3.0], "#fff0c0", 0.09, 6, true);
  b.lamp("dt", [0, 2.4, 7.0], "#fff0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("drive-hito", [1.6, 0, 7.4], { ...fig, cloth: "#18140c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("drive-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
