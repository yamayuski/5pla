import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 消防署の仮眠室兼事務室（x=-3〜3, z=0〜10）。指令盤 shirei, 出動表 shutsudo, 防火服 bouka, 二段ベッド bed2, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4c4c44");
  const wall = b.mat("#848478");
  const ceil = b.mat("#5c5c54");
  b.room("sk", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#2c2c28"), { locked: true, interactive: false });
  b.register("shirei", b.box("shirei", [0.9, 0.6, 0.1], [-2.9, 1.4, 4], b.mat("#c82020")));
  b.register("shutsudo", b.box("shutsudo", [1.0, 0.7, 0.05], [2.95, 1.5, 4.5], b.mat("#e8e8e0")));
  b.register("bouka", b.box("bouka", [0.6, 1.5, 0.3], [2.6, 0.8, 7], b.mat("#c8a020")));
  b.register("bed2", b.box("bed2", [1.0, 1.5, 2.0], [-2.4, 0.75, 8], b.mat("#586878")));
  b.sign("sk-s", ["出動時間　三十秒", "走るな　急げ"], [0.8, 0.4], [0, 2.2, 9.9], Math.PI, { bg: "#c02010", fg: "#ffffff" });
  b.lamp("sk", [0, 2.4, 3], "#f0f0e0", 0.12, 6, true);
  b.lamp("sk", [0, 2.4, 7], "#e8e8d8", 0.1, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shobo", [2.0, 0, 8.5], { ...fig, cloth: "#383834", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shobo2", [0, 0, 9.2], { ...fig, cloth: "#181410", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
