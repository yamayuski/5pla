import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の公園の東屋（x=-3〜3, z=0〜11）。紙芝居の舞台 butai, 拍子木 hyoshigi2, 自転車 jitensha, ベンチ bench6, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a4034");
  const wall = b.mat("#545a4a");
  const ceil = b.mat("#242a1e");
  b.room("kf", [0, 0, 5.5], 6, 11, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#06080a"), { locked: true, interactive: false });
  b.register("butai", b.box("butai", [0.8, 0.8, 0.3], [-2.0, 0.8, 4], b.mat("#c08030")));
  b.register("hyoshigi2", b.box("hyoshigi2", [0.3, 0.05, 0.1], [2.2, 0.9, 4], b.mat("#c8a060")));
  b.register("jitensha", b.box("jitensha", [1.4, 0.9, 0.4], [2.4, 0.45, 8], b.mat("#4a4a50")));
  b.register("bench6", b.box("bench6", [1.6, 0.45, 0.5], [-2.2, 0.22, 8], b.mat("#7a6040")));
  b.sign("kf-s", ["東屋", "紙芝居　夕方五時"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#c08030", fg: "#ffffff" });
  b.lamp("kf", [0, 2.8, 3.3], "#e0f0c0", 0.09, 6, true);
  b.lamp("kf", [0, 2.8, 7.699999999999999], "#e0f0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kamishibai", [1.6, 0, 9.2], { ...fig, cloth: "#5a5040", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kamishibai2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
