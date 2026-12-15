import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** モノレール車両内（x=-1.5〜1.5, z=0〜14）。最前席 saizen, 路線図 rosen, つり革 tsurikawa, 運転室の窓 mado, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b8c0c8");
  const wall = b.mat("#d0d8e0");
  const ceil = b.mat("#5a6068");
  b.room("mr", [0, 0, 7.0], 3, 14, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030405"), { locked: true, interactive: false });
  b.register("saizen", b.box("saizen", [0.8, 0.5, 0.6], [0, 0.25, 12], b.mat("#304868")));
  b.register("rosen", b.box("rosen", [1.0, 0.4, 0.05], [0, 1.7, 1.0], b.mat("#e8e8e0")));
  b.register("tsurikawa", b.box("tsurikawa", [0.1, 0.4, 2.4], [0.8, 2.0, 6], b.mat("#c0c0c0")));
  b.register("mado", b.box("mado", [1.4, 0.8, 0.05], [0, 1.6, 13.2], b.mat("#10161c")));
  b.sign("mr-s", ["車両", "次は　終点　※存在しない駅"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#204060", fg: "#e0f0ff" });
  b.lamp("mr", [0, 2.4, 4.2], "#e0f0ff", 0.09, 6, true);
  b.lamp("mr", [0, 2.4, 9.799999999999999], "#e0f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("mr-hito", [0.0, 0, 11.0], { ...fig, cloth: "#080a0e", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("mr-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
