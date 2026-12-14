import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 町営卓球場（x=-3〜3, z=0〜13）。卓球台 daitaku, ラケット raketto, 得点板 tokuten, 球かご kago, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8aa090");
  const wall = b.mat("#98b0a0");
  const ceil = b.mat("#505858");
  b.room("tk", [0, 0, 6.5], 6, 13, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050707"), { locked: true, interactive: false });
  b.register("daitaku", b.box("daitaku", [1.5, 0.76, 2.7], [0, 0.38, 6], b.mat("#2a5a8a")));
  b.register("raketto", b.box("raketto", [0.2, 0.02, 0.3], [2.3, 0.8, 3], b.mat("#c03030")));
  b.register("tokuten", b.box("tokuten", [1.0, 0.5, 0.1], [-2.9, 1.6, 6], b.mat("#202020")));
  b.register("kago", b.box("kago", [0.5, 0.4, 0.5], [2.3, 0.2, 10], b.mat("#e0e0d0")));
  b.sign("tk-s", ["卓球場", "利用時間　二十一時まで"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#5a7068", fg: "#f0fff8" });
  b.lamp("tk", [0, 3.0, 3.9], "#e0f8f0", 0.09, 6, true);
  b.lamp("tk", [0, 3.0, 9.1], "#e0f8f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tk-hito", [0.0, 0, 11.0], { ...fig, cloth: "#10161a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tk-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
