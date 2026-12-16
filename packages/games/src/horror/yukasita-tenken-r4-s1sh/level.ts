import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古い日本家屋の和室と床下の入口（x=-3〜3, z=0〜11）。点検口 tenken, 畳 tatami, 仏壇 butsudan, 柱時計 tokei, 玄関 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a4a38");
  const wall = b.mat("#6a5a48");
  const ceil = b.mat("#2e2418");
  b.room("yt", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030201"), { locked: true, interactive: false });
  b.register("tenken", b.box("tenken", [0.8, 0.05, 0.8], [0, 0.03, 3.5], b.mat("#201810")));
  b.register("tatami", b.box("tatami", [2.0, 0.1, 1.0], [-2.0, 0.05, 5], b.mat("#908860")));
  b.register("butsudan", b.box("butsudan", [1.0, 1.6, 0.6], [2.5, 0.8, 7], b.mat("#302018")));
  b.register("tokei", b.box("tokei", [0.4, 1.2, 0.3], [-2.7, 1.4, 9], b.mat("#706040")));
  b.sign("yt-s", ["和室", "床下点検　実施中　（ブレーカーを　落とさないこと）"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#403018", fg: "#fff0cc" });
  b.lamp("yt", [0, 2.4, 3.3], "#ffe0a8", 0.09, 6, true);
  b.lamp("yt", [0, 2.4, 7.699999999999999], "#ffe0a8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yt-hito", [0.0, 0, 9.6], { ...fig, cloth: "#080604", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yt-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
