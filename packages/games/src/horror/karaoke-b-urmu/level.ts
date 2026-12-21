import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** カラオケ店の個室と廊下（x=-2〜2, z=0〜10）。モニター monitor, デンモク denmoku, ソファ sofa, マイク mic, 個室の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a3a5a");
  const wall = b.mat("#382238");
  const ceil = b.mat("#06020a");
  b.room("kr", [0, 0, 5.0], 4, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000004"), { locked: true, interactive: false });
  b.register("monitor", b.box("monitor", [1.4, 0.8, 0.2], [0.0, 1.5, 2.0], b.mat("#101030")));
  b.register("denmoku", b.box("denmoku", [0.4, 0.3, 0.1], [-1.4, 0.8, 3.8], b.mat("#c0c0c0")));
  b.register("sofa", b.box("sofa", [1.6, 0.6, 0.7], [1.3, 0.3, 5.4], b.mat("#4a2a3a")));
  b.register("mic", b.box("mic", [0.1, 0.3, 0.1], [-1.6, 0.7, 7.2], b.mat("#202020")));
  b.sign("kr-s", ["個室", "退室時間　超過"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#06020a", fg: "#d070e0" });
  b.lamp("kr", [0, 2.4, 3.0], "#d070e0", 0.09, 6, true);
  b.lamp("kr", [0, 2.4, 7.0], "#d070e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kr-hito", [0.0, 0, 8.4], { ...fig, cloth: "#020104", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kr-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
