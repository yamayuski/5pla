import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** サービスエリアの仮眠室（x=-3〜3, z=0〜10）。乗客名簿 jokyaku, バスの時刻表 jikoku, 自販機 jihanki, 窓 mado9, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3c4048");
  const wall = b.mat("#686c78");
  const ceil = b.mat("#484c58");
  b.room("cb", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#1c1e24"), { locked: true, interactive: false });
  b.register("jokyaku", b.box("jokyaku", [0.5, 0.05, 0.4], [-2.0, 0.85, 4], b.mat("#f0f0e8")));
  b.register("jikoku", b.box("jikoku", [1.0, 0.7, 0.05], [2.95, 1.6, 4.5], b.mat("#e8e8e0")));
  b.register("jihanki", b.box("jihanki", [0.8, 1.8, 0.7], [2.5, 0.9, 7.5], b.mat("#c82828")));
  b.register("mado9", b.box("mado9", [0.05, 1.2, 2.4], [-2.95, 1.6, 7], b.mat("#101820")));
  b.sign("cb-s", ["休憩　十五分", "遅れた方は　置いていきます"], [0.8, 0.4], [0, 2.2, 9.9], Math.PI, { bg: "#204880", fg: "#ffffff" });
  b.lamp("cb", [0, 2.4, 3], "#e8f0ff", 0.1, 6, true);
  b.lamp("cb", [0, 2.4, 7], "#e0e8f8", 0.08, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("noriba", [-2.0, 0, 8], { ...fig, cloth: "#202430", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("untenshu", [0, 0, 9.2], { ...fig, cloth: "#0c0e14", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
