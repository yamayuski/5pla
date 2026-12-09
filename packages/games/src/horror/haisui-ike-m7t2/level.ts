import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 配水池の点検通路（x=-4〜4, z=0〜18）。水位計 gauge（register）、バルブ valve-a/b（register）、池の水面 pool（isPickable=false）、
 * 出口 exit-door（入口の鉄扉）。人影 wader は池の中、watcher は通路の奥。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5e5e");
  const wall = b.mat("#7a8080");
  const ceil = b.mat("#4a4e4e");
  b.room("works", [0, 0, 9], 8, 18, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#3a4a4a"), { locked: true, interactive: false });
  const pool = b.box("pool", [3.0, 0.05, 12], [2.4, 0.04, 10], b.mat("#1a3a4a"));
  pool.isPickable = false;
  b.register("gauge", b.box("gauge", [0.5, 0.5, 0.15], [-3.9, 1.5, 4], b.mat("#c8c8c0")));
  b.sign("gauge-face", ["水位", "満水"], [0.4, 0.3], [-3.8, 1.5, 4], Math.PI / 2, { bg: "#101010", fg: "#58e0a8", glow: 0.7 });
  b.register("valve-a", b.cylinder("valve-a", 0.3, 0.3, [-3.7, 1.0, 9], b.mat("#c82020")));
  b.register("valve-b", b.cylinder("valve-b", 0.3, 0.3, [-3.7, 1.0, 14], b.mat("#c82020")));
  b.sign("warn", ["立入禁止", "水質管理区域"], [1.2, 0.5], [3.95, 1.8, 6], -Math.PI / 2, { bg: "#e8c020", fg: "#111" });
  b.lamp("works", [-2, 3.3, 5], "#e0f0ff", 0.4, 9, true);
  b.lamp("works", [-2, 3.3, 12], "#e0f0ff", 0.35, 9, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("wader", [2.4, 0, 8], { ...fig, skin: "#a8b0b0", cloth: "#10202a" }, false).rotation.y = Math.PI;
  b.figure("watcher", [-1.5, 0, 17], { ...fig, cloth: "#1a2a3a", height: 1.1 }, false).rotation.y = Math.PI;
  return {};
};
