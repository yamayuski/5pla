import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山の避難小屋（x=-3〜3, z=0〜9）。記録ノート note、薪ストーブ stove、梯子の寝床 bunk、凍った窓 frost、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a3a28");
  const wall = b.mat("#6a5238");
  const ceil = b.mat("#5a4630");
  b.room("hut", [0, 0, 4.5], 6, 9, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#503820"), { locked: true, interactive: false });
  b.register("note", b.box("note", [0.5, 0.05, 0.4], [-2.4, 0.9, 3], b.mat("#d8d0b0")));
  b.register("stove", b.box("stove", [0.7, 0.9, 0.7], [2.4, 0.45, 3], b.mat("#303030")));
  b.register("bunk", b.box("bunk", [1.8, 0.3, 1.0], [-2.0, 1.4, 7.5], b.mat("#6a5a40")));
  b.register("frost", b.box("frost", [1.2, 0.8, 0.05], [2.95, 1.4, 6], b.mat("#c8e0f0")));
  b.sign("temp", ["室温", "－１２℃"], [0.8, 0.4], [0, 2.0, 8.9], Math.PI, { bg: "#081018", fg: "#a0e0ff" });
  b.lamp("hut", [0, 2.2, 3], "#ffb060", 0.2, 6, true);
  b.lamp("hut", [0, 2.2, 7], "#ff9040", 0.16, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("climber", [-2.0, 0, 7.0], { ...fig, cloth: "#c0c8d0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("snow", [0, 0, 8.4], { ...fig, cloth: "#e8f0f8", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
