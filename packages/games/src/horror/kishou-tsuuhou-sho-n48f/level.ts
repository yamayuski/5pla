import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 測候所の観測室（x=-3〜3, z=0〜11）。百葉箱 hyakuyou, 気圧計 kiatsu, 観測日誌 kansoku, 雨量計 uryou, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#707880");
  const wall = b.mat("#9098a0");
  const ceil = b.mat("#383c40");
  b.room("ky2", [0, 0, 5.5], 6, 11, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0c0e10"), { locked: true, interactive: false });
  b.register("hyakuyou", b.box("hyakuyou", [0.7, 0.9, 0.7], [-2.4, 0.45, 3.5], b.mat("#e8e8e0")));
  b.register("kiatsu", b.box("kiatsu", [0.4, 0.4, 0.2], [2.8, 1.5, 4.5], b.mat("#a08040")));
  b.register("kansoku", b.box("kansoku", [0.4, 0.05, 0.3], [-2.5, 0.95, 7.5], b.mat("#d8d0b8")));
  b.register("uryou", b.box("uryou", [0.4, 0.5, 0.4], [2.5, 0.25, 9], b.mat("#808888")));
  b.sign("ky2-s", ["観測室", "夜間観測　毎正時"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#607080", fg: "#ffffff" });
  b.lamp("ky2", [0, 2.5, 3.3], "#f0f8ff", 0.09, 6, true);
  b.lamp("ky2", [0, 2.5, 7.699999999999999], "#f0f8ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kansokusha", [1.6, 0, 8.8], { ...fig, cloth: "#d0d8e0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kansokusha2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
