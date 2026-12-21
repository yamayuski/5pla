import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 釣り堀の管理小屋（x=-2.5〜2.5, z=0〜10）。魚籠 biku, 釣果帳 chouka, 生簀の窓 ikesu, 餌箱 esa, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3c4838");
  const wall = b.mat("#6c7c60");
  const ceil = b.mat("#485444");
  b.room("tb", [0, 0, 5.0], 5, 10, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#1c2418"), { locked: true, interactive: false });
  b.register("biku", b.cylinder("biku", 0.35, 0.6, [-2.0, 0.3, 4], b.mat("#8a7a50")));
  b.register("chouka", b.box("chouka", [0.5, 0.05, 0.4], [0.5, 0.9, 5.5], b.mat("#e8e0c8")));
  b.register("ikesu", b.box("ikesu", [0.05, 1.0, 2.0], [2.45, 1.5, 7], b.mat("#183040")));
  b.register("esa", b.box("esa", [0.5, 0.3, 0.4], [-2.0, 0.15, 8], b.mat("#a07040")));
  b.sign("tb-s", ["釣れたら　報告", "夜釣り禁止"], [0.8, 0.4], [0, 2.1, 9.9], Math.PI, { bg: "#e0e8d0", fg: "#203820" });
  b.lamp("tb", [0, 2.3, 3], "#e8f0d8", 0.12, 5, true);
  b.lamp("tb", [0, 2.3, 7], "#e0e8d0", 0.1, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tsuribito", [2.0, 0, 8.5], { ...fig, cloth: "#283828", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("mizu", [0, 0, 9.2], { ...fig, cloth: "#102018", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
