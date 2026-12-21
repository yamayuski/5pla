import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ビル地下の電気室（x=-2〜2, z=0〜11）。受電盤 jyuden, 点検表 tenken, 絶縁マット mat, 変圧器 henatsu, 階段への扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8e90");
  const wall = b.mat("#6a6e70");
  const ceil = b.mat("#1a1c1e");
  b.room("dk", [0, 0, 5.5], 4, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010202"), { locked: true, interactive: false });
  b.register("jyuden", b.box("jyuden", [1.4, 2.0, 0.5], [-1.2, 1.0, 2.8], b.mat("#7a8a8a")));
  b.register("tenken", b.box("tenken", [0.5, 0.7, 0.1], [1.9, 1.4, 4.4], b.mat("#e8e8d8")));
  b.register("mat", b.box("mat", [1.2, 0.05, 1.8], [0.0, 0.03, 6.0], b.mat("#303030")));
  b.register("henatsu", b.box("henatsu", [1.2, 1.6, 1.0], [1.2, 0.8, 8.8], b.mat("#506060")));
  b.sign("dk-s", ["電気室", "高圧危険　単独作業　禁止"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#1a1c1e", fg: "#e0f0ff" });
  b.lamp("dk", [0, 2.5999999999999996, 3.3], "#e0f0ff", 0.09, 6, true);
  b.lamp("dk", [0, 2.5999999999999996, 7.699999999999999], "#e0f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("dk-hito", [0.0, 0, 9.6], { ...fig, cloth: "#020204", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("dk-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
