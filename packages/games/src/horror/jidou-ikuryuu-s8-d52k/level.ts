import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** オフィスのコールセンターフロア（x=-4〜4, z=0〜13）。ブース buusu, 電話機 denwaki, コーヒーメーカー kohi, 掲示ボード board, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a8a8a0");
  const wall = b.mat("#b8b8b0");
  const ceil = b.mat("#585850");
  b.room("jk", [0, 0, 6.5], 8, 13, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040404"), { locked: true, interactive: false });
  b.register("buusu", b.box("buusu", [2.0, 1.4, 0.1], [-2.5, 0.7, 3], b.mat("#6a7080")));
  b.register("denwaki", b.box("denwaki", [0.3, 0.15, 0.3], [0.5, 0.85, 5.5], b.mat("#202428")));
  b.register("kohi", b.box("kohi", [0.4, 0.5, 0.4], [3.4, 0.9, 8], b.mat("#404040")));
  b.register("board", b.box("board", [1.6, 1.0, 0.05], [-3.9, 1.6, 10], b.mat("#e0e0d8")));
  b.sign("jk-s", ["コールセンター", "夜間窓口　（本日の　対応件数：　999）"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#384048", fg: "#e0f0ff" });
  b.lamp("jk", [0, 2.5999999999999996, 3.9], "#e8f0f8", 0.09, 6, true);
  b.lamp("jk", [0, 2.5999999999999996, 9.1], "#e8f0f8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("jk-hito", [0.0, 0, 11.8], { ...fig, cloth: "#08080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("jk-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
