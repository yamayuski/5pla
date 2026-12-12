import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 疏水の水門管理小屋（x=-3〜3, z=0〜11）。水位計 suii, 操作ハンドル handle, 水路図 suiro, 窓 mado2, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#385048");
  const wall = b.mat("#486058");
  const ceil = b.mat("#18241e");
  b.room("ss", [0, 0, 5.5], 6, 11, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040808"), { locked: true, interactive: false });
  b.register("suii", b.box("suii", [0.3, 1.6, 0.2], [-2.6, 0.8, 3.5], b.mat("#c0c0b0")));
  b.register("handle", b.box("handle", [0.6, 0.9, 0.6], [2.3, 0.45, 4.5], b.mat("#505850")));
  b.register("suiro", b.box("suiro", [0.9, 0.7, 0.1], [-2.9, 1.5, 7], b.mat("#d0d0b0")));
  b.register("mado2", b.box("mado2", [0.8, 0.8, 0.1], [2.9, 1.5, 8.5], b.mat("#101820")));
  b.sign("ss-s", ["水門小屋", "水位　平常"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#203830", fg: "#e0fff0" });
  b.lamp("ss", [0, 2.5, 3.3], "#a0d0c0", 0.09, 6, true);
  b.lamp("ss", [0, 2.5, 7.699999999999999], "#a0d0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("mizu-hito", [1.5, 0, 8.8], { ...fig, cloth: "#182828", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("mizu-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
