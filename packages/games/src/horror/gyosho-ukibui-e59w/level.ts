import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 調査船の操舵室（x=-3〜3, z=0〜10）。ソナー画面 sonar, 無線機 musen, 海図 kaizu, 船窓 sousha, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#304048");
  const wall = b.mat("#405860");
  const ceil = b.mat("#182028");
  b.room("gs", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#04080a"), { locked: true, interactive: false });
  b.register("sonar", b.box("sonar", [1.0, 0.8, 0.3], [-2.2, 1.2, 3], b.mat("#102830")));
  b.register("musen", b.box("musen", [0.6, 0.4, 0.3], [2.6, 1.2, 4], b.mat("#383c40")));
  b.register("kaizu", b.box("kaizu", [1.0, 0.05, 0.8], [-2.5, 0.95, 6.5], b.mat("#d0c8a8")));
  b.register("sousha", b.box("sousha", [1.2, 0.9, 0.1], [2.8, 1.6, 8], b.mat("#08141c")));
  b.sign("gs-s", ["操舵室", "水深　四十メートル"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#203840", fg: "#c0f0ff" });
  b.lamp("gs", [0, 2.4, 3.0], "#a0d8e8", 0.09, 6, true);
  b.lamp("gs", [0, 2.4, 7.0], "#a0d8e8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("gyoshou-hito", [1.8, 0, 8], { ...fig, cloth: "#103038", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("gyoshou-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
