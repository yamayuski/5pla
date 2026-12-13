import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜道の自販機コーナーの小屋（x=-3〜3, z=0〜10）。自販機 jihanki, 台帳 daicho, 台車 daisha, 釣り銭 tsuri, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5058");
  const wall = b.mat("#5a6068");
  const ceil = b.mat("#1a1e24");
  b.room("jh", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#04060a"), { locked: true, interactive: false });
  b.register("jihanki", b.box("jihanki", [0.9, 1.8, 0.7], [-2.0, 0.9, 3], b.mat("#c04040")));
  b.register("daicho", b.box("daicho", [0.4, 0.05, 0.3], [2.3, 0.8, 4.8], b.mat("#e0dcc8")));
  b.register("daisha", b.box("daisha", [0.7, 0.4, 0.5], [-2.4, 0.2, 7], b.mat("#808890")));
  b.register("tsuri", b.box("tsuri", [0.3, 0.15, 0.2], [2.4, 0.9, 8.5], b.mat("#c0c0c0")));
  b.sign("jh-s", ["補充小屋", "補充ルート　最終　十五番"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#2c3440", fg: "#e0f0ff" });
  b.lamp("jh", [0, 2.4, 3.0], "#a0d8ff", 0.09, 6, true);
  b.lamp("jh", [0, 2.4, 7.0], "#a0d8ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("jihan-hito", [1.6, 0, 7.4], { ...fig, cloth: "#101418", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("jihan-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
