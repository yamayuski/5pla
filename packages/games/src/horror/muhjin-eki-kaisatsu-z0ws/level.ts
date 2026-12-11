import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 無人駅の待合室（x=-2.5〜2.5, z=0〜10）。時刻表 jikokuhyo、駅の時計 tokei5、切符の自販機 kippu、改札のラッチ ratchi、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#686860");
  const wall = b.mat("#888880");
  const ceil = b.mat("#484840");
  b.room("me", [0, 0, 5.0], 5, 10, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#1c1c18"), { locked: true, interactive: false });
  b.register("jikokuhyo", b.box("jikokuhyo", [1.0, 0.8, 0.05], [-2.45, 1.6, 4], b.mat("#e8e8d8")));
  b.register("tokei5", b.cylinder("tokei5", 0.3, 0.06, [0, 2.2, 9.85], b.mat("#e0e0d0")));
  b.register("kippu", b.box("kippu", [0.6, 1.4, 0.5], [2.1, 0.7, 5], b.mat("#304868")));
  b.register("ratchi", b.box("ratchi", [0.2, 1.0, 0.6], [0.8, 0.5, 8], b.mat("#808888")));
  b.sign("me-s", ["無人駅", "始発　5:12"], [0.8, 0.4], [0, 2.3, 9.9], Math.PI, { bg: "#206040", fg: "#ffffff" });
  b.lamp("me", [0, 2.4, 3], "#d8e0c8", 0.1, 5, true);
  b.lamp("me", [0, 2.4, 7], "#d0d8c0", 0.08, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("matsu", [1.9, 0, 8.6], { ...fig, cloth: "#303030", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("matsu2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
