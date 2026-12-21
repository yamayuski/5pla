import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 発掘現場（x=-5〜5, z=0〜16）。仮設テントの作業台 table（register）、出土品トレイ tray（register）、
 * トレンチ trench-0〜2（穴の床 isPickable=false）、グリッド杭 stake-0〜3、出口 exit-door。人影 digger はトレンチ、watcher は杭の陰。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5a3a");
  const wall = b.mat("#c8c0a0");
  const ceil = b.mat("#d8d0b0");
  b.room("site", [0, 0, 8], 10, 16, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 10, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#5a5a3a"), { locked: true, interactive: false });
  b.register("table", b.box("table", [2.0, 0.85, 1.0], [-2.5, 0.43, 3], b.mat("#8a7a5a")));
  b.register("tray", b.box("tray", [0.8, 0.08, 0.5], [-2.5, 0.9, 3], b.mat("#c8c8c0")));
  for (let i = 0; i < 3; i++) {
    const tr = b.box("trench-" + i, [2.4, 0.05, 2.4], [2.5, 0.03, 6 + i * 3.5], b.mat("#2a1a0a"));
    tr.isPickable = false;
    b.box("stake-" + i, [0.1, 1.0, 0.1], [0.9, 0.5, 6 + i * 3.5], b.mat("#e8c020"));
  }
  b.sign("tag", ["出土品　番号", "No. 41 ／ 本日 40 点"], [1.2, 0.5], [-4.95, 1.8, 5], Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.lamp("site", [-2, 2.9, 3], "#fff4d0", 0.45, 9, true);
  b.lamp("site", [2, 2.9, 11], "#fff4d0", 0.35, 9, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("digger", [2.5, 0, 9.5], { ...fig, cloth: "#8a7a4a", height: 0.9 }, false).rotation.y = Math.PI;
  b.figure("watcher", [-3.5, 0, 12.5], { ...fig, cloth: "#1a1a1a", height: 1.1 }, false).rotation.y = Math.PI / 2;
  return {};
};
