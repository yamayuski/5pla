import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 清掃工場の計量棟（x=-2.5〜2.5, z=0〜10）。計量器 keiryouki、搬入伝票 denpyou、ITVモニター itv、窓 mado14、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#58584c");
  const wall = b.mat("#787868");
  const ceil = b.mat("#403c30");
  b.room("ng", [0, 0, 5.0], 5, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#181610"), { locked: true, interactive: false });
  b.register("keiryouki", b.box("keiryouki", [0.5, 0.5, 0.3], [-2.2, 1.2, 4], b.mat("#c0c0b0")));
  b.register("denpyou", b.box("denpyou", [0.4, 0.04, 0.3], [1.0, 0.9, 3.5], b.mat("#e8e0c8")));
  b.register("itv", b.box("itv", [0.8, 0.5, 0.1], [2.45, 1.6, 5.5], b.mat("#102010")));
  b.register("mado14", b.box("mado14", [2.0, 1.2, 0.05], [0, 1.5, 9.85], b.mat("#202830")));
  b.sign("ng-s", ["計量棟", "搬入車は　一旦停止"], [0.8, 0.4], [0, 2.2, 9.9], Math.PI, { bg: "#d8c020", fg: "#101010" });
  b.lamp("ng", [0, 2.4, 3], "#e0e0d0", 0.1, 5, true);
  b.lamp("ng", [0, 2.4, 7], "#d8d8c8", 0.08, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shuushuu", [1.8, 0, 8.6], { ...fig, cloth: "#303030", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shuushuu2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
