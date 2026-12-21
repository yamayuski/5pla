import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 城跡資料館の展示室（x=-3〜3, z=0〜11）。甲冑のケース katchu、古文書 komonjo、城の模型 moke、館内の鍵 kagi3、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a4036");
  const wall = b.mat("#6a5c4c");
  const ceil = b.mat("#382e24");
  b.room("sr", [0, 0, 5.5], 6, 11, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#14100c"), { locked: true, interactive: false });
  b.register("katchu", b.box("katchu", [1.0, 2.0, 0.8], [-2.4, 1.0, 5], b.mat("#506070")));
  b.register("komonjo", b.box("komonjo", [0.8, 0.1, 0.5], [0.3, 0.9, 3.5], b.mat("#d8c898")));
  b.register("moke", b.box("moke", [1.6, 0.6, 1.2], [1.8, 0.5, 7], b.mat("#8a7858")));
  b.register("kagi3", b.box("kagi3", [0.3, 0.3, 0.1], [2.9, 1.4, 10], b.mat("#c8a030")));
  b.sign("sr-s", ["城跡資料館", "展示品に　触れないでください"], [0.9, 0.5], [0, 2.4, 10.9], Math.PI, { bg: "#2a2418", fg: "#e8d8a8" });
  b.lamp("sr", [0, 2.8, 4], "#d8c090", 0.08, 6, true);
  b.lamp("sr", [0, 2.8, 8], "#d0b888", 0.06, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ashigaru", [2.4, 0, 9.6], { ...fig, cloth: "#201c18", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("musha", [0, 0, 10.2], { ...fig, cloth: "#0c0804", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
