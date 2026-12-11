import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 雑居ビルの共用トイレ（x=-2〜2, z=0〜9）。個室ドア kosshitsu、洗面鏡 kagami9、掃除用具入れ souji、窓 mado11、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#70806c");
  const wall = b.mat("#98a894");
  const ceil = b.mat("#586454");
  b.room("bt", [0, 0, 4.5], 4, 9, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#20281c"), { locked: true, interactive: false });
  b.register("kosshitsu", b.box("kosshitsu", [2.4, 1.9, 0.05], [-0.4, 0.95, 5], b.mat("#587058")));
  b.register("kagami9", b.box("kagami9", [1.4, 0.9, 0.04], [0.2, 1.6, 8.85], b.mat("#a0b8b8")));
  b.register("souji", b.box("souji", [0.6, 1.8, 0.5], [1.7, 0.9, 6.5], b.mat("#506050")));
  b.register("mado11", b.box("mado11", [0.6, 0.5, 0.05], [-1.95, 2.0, 3], b.mat("#304038")));
  b.sign("bt-s", ["3階　共用", "使用後は水を流してください"], [0.8, 0.4], [-1.0, 2.2, 8.9], Math.PI, { bg: "#d0d8c0", fg: "#304020" });
  b.lamp("bt", [0, 2.3, 3], "#d0f0c8", 0.1, 5, true);
  b.lamp("bt", [0, 2.3, 6.5], "#c0e8b8", 0.08, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shoubensozo", [1.2, 0, 7.4], { ...fig, cloth: "#303c2c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shoubensozo2", [0, 0, 8.2], { ...fig, cloth: "#0c1408", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
