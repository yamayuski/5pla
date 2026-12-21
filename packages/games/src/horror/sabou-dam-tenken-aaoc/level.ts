import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 砂防ダム内の点検通路（x=-3〜3, z=0〜13）。水位計 suiikei, 排水弁 haisui, 非常灯 hijoutou, 点検簿 tenkenbo, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#505858");
  const wall = b.mat("#606868");
  const ceil = b.mat("#202424");
  b.room("sd", [0, 0, 6.5], 6, 13, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060808"), { locked: true, interactive: false });
  b.register("suiikei", b.box("suiikei", [0.2, 1.6, 0.1], [-2.9, 1.0, 3], b.mat("#d0d0c0")));
  b.register("haisui", b.box("haisui", [0.5, 0.5, 0.4], [2.5, 0.4, 5], b.mat("#506070")));
  b.register("hijoutou", b.box("hijoutou", [0.4, 0.2, 0.2], [-2.7, 2.0, 8], b.mat("#40c040")));
  b.register("tenkenbo", b.box("tenkenbo", [0.4, 0.05, 0.3], [2.4, 0.95, 10], b.mat("#d8d0b8")));
  b.sign("sd-s", ["通路", "砂防ダム　点検　要警戒"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#283838", fg: "#e0f8ff" });
  b.lamp("sd", [0, 2.1999999999999997, 3.9], "#b0d0e0", 0.09, 6, true);
  b.lamp("sd", [0, 2.1999999999999997, 9.1], "#b0d0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sabou-kage", [-1.6, 0, 10.4], { ...fig, cloth: "#0c1418", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sabou-kage2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
