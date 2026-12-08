import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 駅の改札コンコース（x=-5〜5, z=0〜14）。自動改札 gate-1〜3（register、z=7）、
 * 運賃表 fare、残高表示 balance、駅員室 office、出口 exit-door。人影 rider は改札の向こう、staff は駅員室の窓。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8a86");
  const wall = b.mat("#c4c8c4");
  const ceil = b.mat("#d8dcd8");
  b.room("concourse", [0, 0, 7], 10, 14, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 10, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#4a5a6a"), { locked: true, interactive: false });
  for (let i = 0; i < 3; i++) {
    b.register("gate-" + (i + 1), b.box("gate-" + (i + 1), [0.5, 1.0, 1.2], [-2 + i * 2, 0.5, 7], b.mat("#d0d4d8")));
  }
  b.sign("balance", ["残高　¥1,240", "履歴　未確認"], [0.8, 0.4], [0, 1.5, 6.3], Math.PI, { bg: "#101820", fg: "#4af", glow: 0.9 });
  b.sign("fare", ["運賃表", "○○まで　不明"], [1.6, 0.9], [-4.95, 1.8, 8], Math.PI / 2, { bg: "#f0f0e8", fg: "#222" });
  b.register("office", b.box("office", [2.5, 2.4, 1.2], [3, 1.2, 12.8], b.mat("#aab0b0")));
  b.sign("notice", ["始発は　午前五時十二分"], [1.2, 0.3], [0, 2.6, 13.9], Math.PI, { bg: "#f4f0d8", fg: "#222" });
  b.lamp("concourse", [0, 3.0, 4], "#f0f8ff", 0.5, 9, true);
  b.lamp("concourse", [0, 3.0, 10], "#f0f8ff", 0.5, 9, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("rider", [0, 0, 9.5], { ...fig, cloth: "#303038" }, false).rotation.y = Math.PI;
  b.figure("staff", [3, 0, 12.2], { ...fig, cloth: "#1a2a4a" }, false).rotation.y = Math.PI;
  return {};
};
