import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 校舎裏の写真部暗室（x=-2〜2, z=0〜8）。現像液 genzo、引き伸ばし機 hikinobashi、集合写真 shashin5、乾燥ロープ rope、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a2020");
  const wall = b.mat("#6a3030");
  const ceil = b.mat("#301414");
  b.room("ks2", [0, 0, 4.0], 4, 8, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#100808"), { locked: true, interactive: false });
  b.register("genzo", b.box("genzo", [0.8, 0.3, 0.5], [-1.4, 0.9, 3], b.mat("#303030")));
  b.register("hikinobashi", b.box("hikinobashi", [0.5, 1.2, 0.4], [1.5, 0.6, 3.5], b.mat("#606060")));
  b.register("shashin5", b.box("shashin5", [0.6, 0.45, 0.03], [1.9, 1.5, 5.5], b.mat("#e0e0d0")));
  b.register("rope", b.box("rope", [0.05, 0.05, 2.5], [0, 2.0, 4], b.mat("#c8c0a0")));
  b.sign("ks2-s", ["暗室", "点灯禁止　現像中"], [0.9, 0.45], [0, 2.3, 7.9], Math.PI, { bg: "#c02020", fg: "#ffffff" });
  b.lamp("ks2", [0, 2.1999999999999997, 2.4], "#ff3020", 0.09, 6, true);
  b.lamp("ks2", [0, 2.1999999999999997, 5.6], "#ff3020", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("seito", [-0.8, 0, 6.6], { ...fig, cloth: "#303030", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("seito2", [0, 0, 7.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
