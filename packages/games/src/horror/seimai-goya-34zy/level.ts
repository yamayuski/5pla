import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 無人コイン精米所（x=-3〜3, z=0〜10）。精米機 mill-1〜2、コイン投入口 coin（register）、
 * 米袋 sack（register）、料金表 price、出口 exit-door。人影 farmer は機械の陰、stand は奥の戸口。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8068");
  const wall = b.mat("#b4aa94");
  const ceil = b.mat("#8a8470");
  b.room("hut", [0, 0, 5], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#6a7a6a"), { locked: true, interactive: false });
  b.register("mill-1", b.box("mill-1", [1.2, 2.0, 1.0], [-1.6, 1.0, 8.4], b.mat("#6a8a6a")));
  b.register("mill-2", b.box("mill-2", [1.2, 2.0, 1.0], [1.6, 1.0, 8.4], b.mat("#8a6a6a")));
  b.register("coin", b.box("coin", [0.3, 0.2, 0.1], [-1.6, 1.2, 7.85], b.mat("#c8a820"), { collide: false }));
  b.register("sack", b.box("sack", [0.6, 0.9, 0.4], [2.4, 0.45, 4], b.mat("#d8d0b8")));
  b.sign("price", ["玄米　30kg　二百円", "精米後の袋は置いていってください"], [1.4, 0.5], [0, 1.8, 9.9], Math.PI, { bg: "#f4f0d8", fg: "#222" });
  b.sign("hours", ["年中無休　二十四時間", "管理者　不在"], [1.0, 0.4], [-2.95, 1.6, 4], Math.PI / 2, { bg: "#f0ecd8", fg: "#222" });
  b.lamp("hut", [0, 2.4, 3], "#fff8d0", 0.5, 8, true);
  b.lamp("hut", [0, 2.4, 7], "#fff8d0", 0.5, 8, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("farmer", [-2.4, 0, 6.5], { ...fig, cloth: "#5a6a3a" }, false).rotation.y = Math.PI / 2;
  b.figure("stand", [0, 0, 9.4], { ...fig, cloth: "#2a2a24", longHair: true }, false).rotation.y = Math.PI;
  return {};
};
