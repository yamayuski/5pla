import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ドライブスルー車線と店舗の外壁（x=-2〜2, z=0〜13）。注文スピーカー supika, メニュー看板 menu, 受取窓 mado, 路面の矢印 yajirushi, 駐車場への出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a3c44");
  const wall = b.mat("#282a30");
  const ceil = b.mat("#101218");
  b.room("dt", [0, 0, 6.5], 4, 13, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020204"), { locked: true, interactive: false });
  b.register("supika", b.box("supika", [0.4, 1.0, 0.3], [-1.5, 0.9, 3], b.mat("#303030")));
  b.register("menu", b.box("menu", [1.0, 1.4, 0.15], [1.4, 1.2, 5], b.mat("#e0a020")));
  b.register("mado", b.box("mado", [1.2, 1.2, 0.3], [-1.4, 1.2, 9], b.mat("#d0d8e0")));
  b.register("yajirushi", b.box("yajirushi", [0.8, 0.02, 1.6], [0.0, 0.01, 7], b.mat("#e0e0e0")));
  b.sign("dt-s", ["車線", "ご注文を　どうぞ　　お進みください"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#d03020", fg: "#fff8d0" });
  b.lamp("dt", [0, 3.1999999999999997, 3.9], "#ffe080", 0.09, 6, true);
  b.lamp("dt", [0, 3.1999999999999997, 9.1], "#ffe080", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("dt-hito", [0.0, 0, 11.6], { ...fig, cloth: "#0a0a0c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("dt-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
