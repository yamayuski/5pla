import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 交番の中（x=-2.5〜2.5, z=0〜10）。落とし物台帳 otoshi, 巡回表 junkai, 無線 musen7, 掲示板 keiji2, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#484c54");
  const wall = b.mat("#7c8290");
  const ceil = b.mat("#585e68");
  b.room("kb", [0, 0, 5.0], 5, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#202428"), { locked: true, interactive: false });
  b.register("otoshi", b.box("otoshi", [0.6, 0.06, 0.45], [-1.8, 0.85, 4], b.mat("#e8e0d0")));
  b.register("junkai", b.box("junkai", [0.9, 0.6, 0.05], [2.45, 1.5, 4.5], b.mat("#f0f0e8")));
  b.register("musen7", b.box("musen7", [0.4, 0.3, 0.25], [1.8, 0.95, 7], b.mat("#303838")));
  b.register("keiji2", b.box("keiji2", [1.0, 1.2, 0.05], [-2.45, 1.6, 8], b.mat("#e8e0c8")));
  b.sign("kb-s", ["交番", "ご用の方は　無線で"], [0.8, 0.4], [0, 2.2, 9.9], Math.PI, { bg: "#204890", fg: "#ffffff" });
  b.lamp("kb", [0, 2.4, 3], "#e8f0ff", 0.1, 5, true);
  b.lamp("kb", [0, 2.4, 7], "#e0e8f8", 0.08, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shounen", [-1.8, 0, 8.5], { ...fig, cloth: "#202428", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("keikan", [0, 0, 9.2], { ...fig, cloth: "#0c0e10", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
