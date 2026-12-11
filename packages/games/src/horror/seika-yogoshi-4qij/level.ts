import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 魚市場の冷凍倉庫（x=-3〜3, z=0〜11）。冷凍マグロ maguro、競り台帳 seri、吊り下げフック hook、氷の山 koori、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8098a0");
  const wall = b.mat("#a0b8c0");
  const ceil = b.mat("#607078");
  b.room("sy2", [0, 0, 5.5], 6, 11, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#182024"), { locked: true, interactive: false });
  b.register("maguro", b.box("maguro", [2.0, 0.5, 0.6], [-2.0, 0.9, 4], b.mat("#406080")));
  b.register("seri", b.box("seri", [0.4, 0.04, 0.3], [2.4, 0.95, 3.5], b.mat("#e0e0d0")));
  b.register("hook", b.box("hook", [0.1, 0.8, 0.1], [2.0, 2.2, 6.5], b.mat("#808080")));
  b.register("koori", b.box("koori", [1.4, 0.6, 1.4], [-2.0, 0.3, 8], b.mat("#c0e0f0")));
  b.sign("sy2-s", ["冷凍倉庫", "マイナス五十度"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#2080c0", fg: "#ffffff" });
  b.lamp("sy2", [0, 3.0, 3.3], "#d0f0ff", 0.09, 6, true);
  b.lamp("sy2", [0, 3.0, 7.699999999999999], "#d0f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kyaku9", [1.4, 0, 9.4], { ...fig, cloth: "#d0d8e0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kyaku10", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
