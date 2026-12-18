import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 砂防ダム脇の管理小屋（x=-2〜2, z=0〜10）。点検表 hyou, 水位計 suii, 長靴の棚 nagagutsu, 覗き窓 mado, 外への出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#606a60");
  const wall = b.mat("#4a544a");
  const ceil = b.mat("#20281e");
  b.room("sb", [0, 0, 5.0], 4, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010201"), { locked: true, interactive: false });
  b.register("hyou", b.box("hyou", [0.7, 0.5, 0.1], [-1.4, 1.3, 2.8], b.mat("#c8c0a0")));
  b.register("suii", b.box("suii", [0.3, 1.2, 0.3], [1.5, 0.6, 4.8], b.mat("#808878")));
  b.register("nagagutsu", b.box("nagagutsu", [0.8, 0.5, 0.4], [-1.4, 0.25, 6.8], b.mat("#2a2a20")));
  b.register("mado", b.box("mado", [1.0, 0.7, 0.1], [0.5, 1.5, 9.8], b.mat("#101810")));
  b.sign("sb-s", ["管理小屋", "点検は　二人一組で　一人は　入らない"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#20281e", fg: "#c0d8c0" });
  b.lamp("sb", [0, 2.4, 3.0], "#c0d8c0", 0.09, 6, true);
  b.lamp("sb", [0, 2.4, 7.0], "#c0d8c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sb-hito", [0.0, 0, 8.4], { ...fig, cloth: "#040604", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sb-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
