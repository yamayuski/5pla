import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 浄水場の管理棟（x=-3〜3, z=0〜10）。水位計 suii, 沈殿池の窓 chinden, バルブ valve9, 薬品タンク tank9, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#506058");
  const wall = b.mat("#6c8078");
  const ceil = b.mat("#3c4c44");
  b.room("jn", [0, 0, 5.0], 6, 10, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#142018"), { locked: true, interactive: false });
  b.register("suii", b.box("suii", [0.6, 1.2, 0.2], [-2.7, 1.4, 4], b.mat("#304038")));
  b.register("chinden", b.box("chinden", [2.2, 1.2, 0.05], [0, 1.6, 9.85], b.mat("#304850")));
  b.register("valve9", b.cylinder("valve9", 0.2, 0.1, [2.2, 1.0, 5.5], b.mat("#a03020")));
  b.register("tank9", b.cylinder("tank9", 0.6, 2.2, [-1.5, 1.1, 7], b.mat("#c0c8c0")));
  b.sign("jn-s", ["浄水場", "立入禁止"], [0.8, 0.4], [-2.0, 2.4, 9.9], Math.PI, { bg: "#204860", fg: "#e8f8ff" });
  b.lamp("jn", [0, 2.7, 3], "#d0f0e8", 0.1, 6, true);
  b.lamp("jn", [0, 2.7, 7], "#c0e4dc", 0.08, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("suiyou", [2.2, 0, 8.3], { ...fig, cloth: "#283c38", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("suiyou2", [0, 0, 9.2], { ...fig, cloth: "#081410", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
