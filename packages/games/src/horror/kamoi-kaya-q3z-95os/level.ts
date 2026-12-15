import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古い日本家屋の寝間（x=-3〜3, z=0〜11）。蚊帳 kaya, 蚊取り線香 katori, 柱時計 tokei, 仏壇 butsudan, 襖 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a6a4a");
  const wall = b.mat("#8a7a58");
  const ceil = b.mat("#3a301e");
  b.room("kk", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050403"), { locked: true, interactive: false });
  b.register("kaya", b.box("kaya", [2.0, 1.6, 2.0], [-1.5, 0.8, 3.5], b.mat("#e8f0e0")));
  b.register("katori", b.box("katori", [0.2, 0.1, 0.2], [2.4, 0.1, 5], b.mat("#506040")));
  b.register("tokei", b.box("tokei", [0.4, 0.9, 0.25], [-2.7, 1.6, 8], b.mat("#503820")));
  b.register("butsudan", b.box("butsudan", [1.0, 1.6, 0.6], [2.3, 0.8, 9.5], b.mat("#201810")));
  b.sign("kk-s", ["寝間", "夏の夜は　蚊帳を　ちゃんと　吊ること"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#4a3a28", fg: "#f0e0b8" });
  b.lamp("kk", [0, 2.4, 3.3], "#ffe0a0", 0.09, 6, true);
  b.lamp("kk", [0, 2.4, 7.699999999999999], "#ffe0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kk-hito", [0.0, 0, 9.8], { ...fig, cloth: "#0a0806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kk-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
