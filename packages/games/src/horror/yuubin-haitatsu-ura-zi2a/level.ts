import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 郵便局の仕分け室（x=-3〜3, z=0〜10）。仕分け棚 shiwake、年賀状の束 nenga、消印機 shouin、配達用バイク haitatsu、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7c6c58");
  const wall = b.mat("#a09078");
  const ceil = b.mat("#645440");
  b.room("yh", [0, 0, 5.0], 6, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#201a10"), { locked: true, interactive: false });
  b.register("shiwake", b.box("shiwake", [2.4, 1.8, 0.5], [-1.8, 0.9, 5], b.mat("#a08860")));
  b.register("nenga", b.box("nenga", [0.5, 0.3, 0.4], [2.0, 0.95, 3], b.mat("#e0d0a0")));
  b.register("shouin", b.box("shouin", [0.6, 0.5, 0.5], [2.4, 0.95, 6.5], b.mat("#505858")));
  b.register("haitatsu", b.box("haitatsu", [0.6, 1.0, 1.6], [-2.3, 0.5, 8.2], b.mat("#c02020")));
  b.sign("yh-s", ["仕分け室", "年賀状　元日必着"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#c02020", fg: "#ffffff" });
  b.lamp("yh", [0, 2.5999999999999996, 3.0], "#f0e0b0", 0.09, 6, true);
  b.lamp("yh", [0, 2.5999999999999996, 7.0], "#f0e0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("haitatsu-in", [1.8, 0, 8.8], { ...fig, cloth: "#2c3c58", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("haitatsu-in2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
