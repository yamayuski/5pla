import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 沼のほとりの小さな祠と桟橋（x=-3〜3, z=0〜12）。供え物のきゅうり kyuri, 祠 hokora, 桟橋 sanbashi, 古い立て札 tatefuda, 農道への出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a4a40");
  const wall = b.mat("#26342c");
  const ceil = b.mat("#06100a");
  b.room("kp", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000201"), { locked: true, interactive: false });
  b.register("kyuri", b.box("kyuri", [0.4, 0.1, 0.2], [-2.0, 0.9, 3.0], b.mat("#40a040")));
  b.register("hokora", b.box("hokora", [0.9, 1.0, 0.7], [-2.0, 0.5, 3.0], b.mat("#6a5a48")));
  b.register("sanbashi", b.box("sanbashi", [1.0, 0.1, 4.0], [1.5, 0.05, 8.0], b.mat("#5a4a30")));
  b.register("tatefuda", b.box("tatefuda", [0.5, 1.2, 0.1], [2.2, 0.6, 5.5], b.mat("#8a7a58")));
  b.sign("kp-s", ["沼", "水に　近づくな　引かれる"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#06100a", fg: "#b8e8c8" });
  b.lamp("kp", [0, 2.8, 3.5999999999999996], "#b8e8c8", 0.09, 6, true);
  b.lamp("kp", [0, 2.8, 8.399999999999999], "#b8e8c8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kp-hito", [0.0, 0, 10.8], { ...fig, cloth: "#010402", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kp-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
