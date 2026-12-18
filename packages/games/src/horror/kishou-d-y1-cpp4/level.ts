import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山頂測候所の観測室（x=-2.5〜2.5, z=0〜11）。百葉箱の記録機 kiroku, 気圧計 kiatsu, 窓の風向計 fuukou, 無線 musen, 出入口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#707868");
  const wall = b.mat("#808878");
  const ceil = b.mat("#303428");
  b.room("kd", [0, 0, 5.5], 5, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010201"), { locked: true, interactive: false });
  b.register("kiroku", b.box("kiroku", [0.8, 1.0, 0.6], [-1.8, 0.5, 3], b.mat("#506058")));
  b.register("kiatsu", b.box("kiatsu", [0.4, 0.4, 0.1], [2.4, 1.6, 5], b.mat("#c8c0a0")));
  b.register("fuukou", b.box("fuukou", [0.3, 0.8, 0.3], [-2.0, 0.4, 7.5], b.mat("#808078")));
  b.register("musen", b.box("musen", [0.5, 0.4, 0.4], [2.0, 1.0, 9.5], b.mat("#303030")));
  b.sign("kd-s", ["観測室", "定時観測は　生き物の有無を　記録せず"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#283028", fg: "#e0f0d8" });
  b.lamp("kd", [0, 2.5999999999999996, 3.3], "#e0e8d0", 0.09, 6, true);
  b.lamp("kd", [0, 2.5999999999999996, 7.699999999999999], "#e0e8d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kd-hito", [0.0, 0, 9.6], { ...fig, cloth: "#080a08", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kd-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
