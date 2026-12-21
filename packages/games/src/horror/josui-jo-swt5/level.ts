import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 浄水場の管理棟（x=-2.5〜2.5, z=0〜11）。水質計 suishitsu, 採水ビン bin, 配水盤 haisui, 濾過池の窓 roka, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#304048");
  const wall = b.mat("#587078");
  const ceil = b.mat("#3c5058");
  b.room("jj", [0, 0, 5.5], 5, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#182028"), { locked: true, interactive: false });
  b.register("suishitsu", b.box("suishitsu", [0.8, 0.7, 0.1], [-2.4, 1.5, 4], b.mat("#c8d8d8")));
  b.register("bin", b.cylinder("bin", 0.12, 0.3, [1.5, 1.05, 5], b.mat("#b0d0e0")));
  b.register("haisui", b.box("haisui", [0.6, 1.2, 0.3], [2.2, 0.6, 7], b.mat("#487868")));
  b.register("roka", b.box("roka", [0.05, 1.0, 2.0], [-2.45, 1.6, 8.5], b.mat("#183840")));
  b.sign("jj-s", ["水質　異常なし", "立入禁止"], [0.8, 0.4], [0, 2.2, 10.9], Math.PI, { bg: "#1060a0", fg: "#ffffff" });
  b.lamp("jj", [0, 2.4, 4], "#d0f0f8", 0.12, 6, true);
  b.lamp("jj", [0, 2.4, 8], "#c8e8f0", 0.1, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kanshi4", [1.9, 0, 8.5], { ...fig, cloth: "#203038", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("mizuman", [0, 0, 9.8], { ...fig, cloth: "#182830", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
