import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜のゴルフ練習場の打席（x=-3〜3, z=0〜16）。打席マット mat, ボール自動供給機 kyoukyuu, 距離看板 kyori, ネットの支柱 shichuu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#2a5a30");
  const wall = b.mat("#305038");
  const ceil = b.mat("#0c1018");
  b.room("gf", [0, 0, 8.0], 6, 16, 5.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 5.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#02040a"), { locked: true, interactive: false });
  b.register("mat", b.box("mat", [1.2, 0.05, 1.2], [0, 0.03, 2], b.mat("#2a8a30")));
  b.register("kyoukyuu", b.box("kyoukyuu", [0.6, 1.0, 0.5], [-2.2, 0.5, 3], b.mat("#c0c0c8")));
  b.register("kyori", b.box("kyori", [1.0, 0.7, 0.05], [2.4, 1.3, 10], b.mat("#e8e8d0")));
  b.register("shichuu", b.box("shichuu", [0.2, 4.0, 0.2], [-2.6, 2.0, 13], b.mat("#505058")));
  b.sign("gf-s", ["打席", "営業時間　二十四時まで"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#1a3a1c", fg: "#f0ffe8" });
  b.lamp("gf", [0, 4.8, 4.8], "#f0fff0", 0.09, 6, true);
  b.lamp("gf", [0, 4.8, 11.2], "#f0fff0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("gf-hito", [0.5, 0, 12.5], { ...fig, cloth: "#080c10", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("gf-hito2", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
