import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古い民家の縁側と庭（x=-3〜3, z=0〜12）。団子の盆 dango, すすき susuki, 縁側の座布団 zabuton, 庭の石灯籠 tourou, 玄関 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6a50");
  const wall = b.mat("#7a7a60");
  const ceil = b.mat("#3a3a28");
  b.room("sz", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040402"), { locked: true, interactive: false });
  b.register("dango", b.box("dango", [0.5, 0.2, 0.5], [0, 0.5, 2], b.mat("#f0e8d0")));
  b.register("susuki", b.box("susuki", [0.2, 1.4, 0.2], [1.2, 0.7, 2], b.mat("#c8c090")));
  b.register("zabuton", b.box("zabuton", [0.5, 0.1, 0.5], [-1.5, 0.05, 3.5], b.mat("#a03030")));
  b.register("tourou", b.box("tourou", [0.5, 1.2, 0.5], [2.2, 0.6, 8], b.mat("#808078")));
  b.sign("sz-s", ["縁側", "十五夜　（月見団子　十五個）"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#403828", fg: "#f8f0c0" });
  b.lamp("sz", [0, 2.8, 3.5999999999999996], "#f0f0c0", 0.09, 6, true);
  b.lamp("sz", [0, 2.8, 8.399999999999999], "#f0f0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sz-hito", [0.0, 0, 10.5], { ...fig, cloth: "#06060a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sz-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
