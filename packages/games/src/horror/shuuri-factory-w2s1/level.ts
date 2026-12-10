import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 自転車修理場（x=-3〜3, z=0〜10）。整備札 fuda, 空気入れ pump, 工具台 kogu, 預かり棚 azukari, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#484440");
  const wall = b.mat("#807868");
  const ceil = b.mat("#5c5850");
  b.room("sf", [0, 0, 5.0], 6, 10, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#282420"), { locked: true, interactive: false });
  b.register("fuda", b.box("fuda", [0.8, 0.5, 0.05], [-2.95, 1.6, 4], b.mat("#e0d8a0")));
  b.register("pump", b.cylinder("pump", 0.1, 0.8, [2.5, 0.4, 5], b.mat("#c02010")));
  b.register("kogu", b.box("kogu", [1.2, 0.9, 0.6], [2.3, 0.45, 7.5], b.mat("#586068")));
  b.register("azukari", b.box("azukari", [0.5, 1.8, 3.0], [-2.7, 0.9, 7.5], b.mat("#4a4038")));
  b.sign("sf-s", ["預かり期限　一週間", "過ぎたものは　処分"], [0.8, 0.4], [0, 2.2, 9.9], Math.PI, { bg: "#e8d8a0", fg: "#301810" });
  b.lamp("sf", [0, 2.5, 3], "#e8e0c0", 0.12, 6, true);
  b.lamp("sf", [0, 2.5, 7], "#e0d8b8", 0.1, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("jitensha", [1.8, 0, 8.7], { ...fig, cloth: "#303030", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sennin", [0, 0, 9.3], { ...fig, cloth: "#181410", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
