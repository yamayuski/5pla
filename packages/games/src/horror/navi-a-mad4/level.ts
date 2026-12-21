import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 停車した軽自動車の車内と路肩（x=-2〜2, z=0〜10）。カーナビ navi, ルームミラー mirror, 後部座席 seat, 懐中電灯の置き場 glove, ドア exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a3a40");
  const wall = b.mat("#2a2a30");
  const ceil = b.mat("#101014");
  b.room("nv", [0, 0, 5.0], 4, 10, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010102"), { locked: true, interactive: false });
  b.register("navi", b.box("navi", [0.8, 0.4, 0.1], [0.0, 1.2, 2.2], b.mat("#203040")));
  b.register("mirror", b.box("mirror", [0.5, 0.2, 0.1], [0.8, 1.8, 2.2], b.mat("#808890")));
  b.register("seat", b.box("seat", [1.6, 0.5, 0.6], [0.0, 0.25, 6.0], b.mat("#303030")));
  b.register("glove", b.box("glove", [0.6, 0.3, 0.1], [-1.0, 0.8, 3.0], b.mat("#202020")));
  b.sign("nv-s", ["車内", "目的地周辺です　音声案内を終了します"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#101014", fg: "#a0c0ff" });
  b.lamp("nv", [0, 2.1999999999999997, 3.0], "#a0c0ff", 0.09, 6, true);
  b.lamp("nv", [0, 2.1999999999999997, 7.0], "#a0c0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("nv-hito", [0.0, 0, 8.8], { ...fig, cloth: "#050508", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("nv-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
