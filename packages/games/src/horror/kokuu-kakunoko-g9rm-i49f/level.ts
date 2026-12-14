import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 小型機の整備格納庫（x=-3〜3, z=0〜15）。機体 kitai, 工具箱 kougu, 点検表 tenken, 牽引車 kenin, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5058");
  const wall = b.mat("#5a6068");
  const ceil = b.mat("#181c20");
  b.room("kk", [0, 0, 7.5], 6, 15, 5.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 5.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060608"), { locked: true, interactive: false });
  b.register("kitai", b.box("kitai", [2.0, 1.6, 3.0], [-1.5, 0.8, 4], b.mat("#c8ccd0")));
  b.register("kougu", b.box("kougu", [0.8, 0.6, 0.5], [2.4, 0.3, 6.5], b.mat("#c03030")));
  b.register("tenken", b.box("tenken", [0.4, 0.05, 0.3], [-2.5, 0.9, 10], b.mat("#e8e8d8")));
  b.register("kenin", b.box("kenin", [1.0, 0.8, 1.6], [2.0, 0.4, 12], b.mat("#d0a020")));
  b.sign("kk-s", ["整備事務所", "機内確認　搭乗者なし"], [0.9, 0.45], [0, 2.3, 14.9], Math.PI, { bg: "#2c3038", fg: "#e0f4ff" });
  b.lamp("kk", [0, 4.8, 4.5], "#e0f0ff", 0.09, 6, true);
  b.lamp("kk", [0, 4.8, 10.5], "#e0f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kokuu-hito", [-1.8, 0, 12.2], { ...fig, cloth: "#0c0e14", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kokuu-hito2", [0, 0, 14.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
