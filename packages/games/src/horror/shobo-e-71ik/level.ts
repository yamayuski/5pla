import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 消防団詰所の車庫と事務室（x=-3〜3, z=0〜11）。ホース掛け hose, 防火衣 bouka, 団員名簿 meibo, 出動表示灯 hyouji, 車庫の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8078");
  const wall = b.mat("#5a524a");
  const ceil = b.mat("#0a0806");
  b.room("sb", [0, 0, 5.5], 6, 11, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("hose", b.box("hose", [1.4, 1.4, 0.4], [-2.2, 0.7, 2.2], b.mat("#c04020")));
  b.register("bouka", b.box("bouka", [0.8, 1.6, 0.4], [2.2, 0.8, 4.2], b.mat("#c0a030")));
  b.register("meibo", b.box("meibo", [1.0, 0.7, 0.1], [-2.6, 1.5, 6.4], b.mat("#d8d0b0")));
  b.register("hyouji", b.box("hyouji", [1.0, 0.4, 0.2], [2.2, 2.4, 8.4], b.mat("#d02020")));
  b.sign("sb-s", ["詰所", "出動中　全員　不在"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#0a0806", fg: "#f0c8a0" });
  b.lamp("sb", [0, 3.0, 3.3], "#f0c8a0", 0.09, 6, true);
  b.lamp("sb", [0, 3.0, 7.699999999999999], "#f0c8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sb-hito", [0.0, 0, 9.4], { ...fig, cloth: "#030201", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sb-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
