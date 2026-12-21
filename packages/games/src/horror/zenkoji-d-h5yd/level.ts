import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山寺の宿坊の和室と縁側（x=-2.5〜2.5, z=0〜11）。文机 fuzukue, 手本 tehon, 行灯 andon, 仏壇 butsudan, 縁側の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7a58");
  const wall = b.mat("#6a5a3a");
  const ceil = b.mat("#0a0804");
  b.room("zk", [0, 0, 5.5], 5, 11, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000100"), { locked: true, interactive: false });
  b.register("fuzukue", b.box("fuzukue", [1.2, 0.4, 0.7], [-1.0, 0.2, 2.6], b.mat("#5a3a2a")));
  b.register("tehon", b.box("tehon", [0.5, 0.05, 0.7], [-1.0, 0.45, 2.6], b.mat("#e0d8c0")));
  b.register("butsudan", b.box("butsudan", [1.0, 1.4, 0.6], [2.0, 0.7, 6.4], b.mat("#2a1a10")));
  b.register("andon", b.box("andon", [0.4, 0.8, 0.4], [-2.0, 0.4, 8.0], b.mat("#d8b878")));
  b.sign("zk-s", ["和室", "宿坊　夜間　写経　静寂　厳守"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#0a0804", fg: "#ffd890" });
  b.lamp("zk", [0, 2.8, 3.3], "#ffd890", 0.09, 6, true);
  b.lamp("zk", [0, 2.8, 7.699999999999999], "#ffd890", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("zk-hito", [0.0, 0, 9.4], { ...fig, cloth: "#020100", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("zk-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
