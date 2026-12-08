import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 無人駅ホーム（x=-3〜3, z=0〜24 の細長い島式）。黄色い線 line、時刻表 timetable、電光 board。
 * 人影 p1〜p3 がホーム端（x=2.4）に立つ。出口の改札 gate は z=0 側。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8a86");
  const wall = b.mat("#3c4048");
  const ceil = b.mat("#505860");
  b.room("hall", [0, 0, 12], 6, 24, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("gate-wall", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("gate", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#6a6e74"), { locked: true, interactive: false });
  b.box("line", [0.25, 0.02, 24], [2.1, 0.01, 12], b.mat("#e8c820"), { collide: false });
  b.box("bench", [0.5, 0.45, 2.4], [-2.6, 0.25, 8], b.mat("#6a4a30"));
  b.sign("timetable", ["時刻表", "最終 24:12 → 次は 始発"], [1.2, 0.8], [-2.95, 1.6, 12], Math.PI / 2, { bg: "#f0f0e8", fg: "#222" });
  b.sign("board", ["次の電車", "まもなく　回送"], [1.6, 0.5], [0, 2.7, 23.9], 0, { bg: "#101010", fg: "#ff9a3c", glow: 0.9 });
  b.sign("notice", ["ホームドアは故障中です", "黄色い線の内側へ"], [1.2, 0.4], [2.95, 1.6, 4], -Math.PI / 2, { bg: "#f4e060", fg: "#222" });
  b.lamp("ph", [0, 3.0, 5], "#e8f0ff", 0.6, 9, true);
  b.lamp("ph", [0, 3.0, 12], "#e8f0ff", 0.6, 9, true);
  b.lamp("ph", [0, 3.0, 19], "#e8f0ff", 0.6, 9, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("p1", [2.6, 0, 6], { ...fig, cloth: "#202830" }, false).rotation.y = -Math.PI / 2;
  b.figure("p2", [2.6, 0, 14], { ...fig, cloth: "#302028" }, false).rotation.y = -Math.PI / 2;
  b.figure("p3", [2.6, 0, 20], { ...fig, cloth: "#303030", longHair: true }, false).rotation.y = -Math.PI / 2;
  return {};
};
