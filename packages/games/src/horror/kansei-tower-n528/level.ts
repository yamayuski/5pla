import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 空港管制塔の管制室（x=-3〜3, z=0〜10）。レーダー radar、交信日誌 nisshi、無線 musen4、滑走路灯の操作盤 rwlight、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#2c3438");
  const wall = b.mat("#586468");
  const ceil = b.mat("#40484c");
  b.room("kt", [0, 0, 5.0], 6, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#181c20"), { locked: true, interactive: false });
  b.register("radar", b.box("radar", [1.0, 0.8, 0.1], [-2.9, 1.4, 4], b.mat("#103018")));
  b.register("nisshi", b.box("nisshi", [0.5, 0.05, 0.4], [0.5, 0.9, 5.5], b.mat("#e0d8c0")));
  b.register("musen4", b.box("musen4", [0.4, 0.3, 0.3], [2.5, 1.0, 6.5], b.mat("#303838")));
  b.register("rwlight", b.box("rwlight", [0.8, 0.5, 0.1], [-2.9, 1.3, 7.5], b.mat("#d8a020")));
  b.sign("kt-s", ["TOWER", "CLOSED 23:59"], [0.8, 0.4], [0, 2.2, 9.9], Math.PI, { bg: "#101820", fg: "#80e0ff" });
  b.lamp("kt", [0, 2.5, 3], "#a8d8e8", 0.1, 6, true);
  b.lamp("kt", [0, 2.5, 7], "#a0d0e0", 0.1, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("haikan", [2.3, 0, 8.5], { ...fig, cloth: "#202830", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kanseikan", [0, 0, 9.2], { ...fig, cloth: "#181c20", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
