import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 学校の宿直室（x=-2.5〜2.5, z=0〜10）。押し入れ oshiire, 古い時計 tokei, 日誌 nisshi, ちゃぶ台 chabudai, 廊下の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b09870");
  const wall = b.mat("#c0a880");
  const ceil = b.mat("#5a4a2a");
  b.room("hy", [0, 0, 5.0], 5, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030201"), { locked: true, interactive: false });
  b.register("oshiire", b.box("oshiire", [1.8, 2.0, 0.6], [-1.8, 1.0, 3.0], b.mat("#907040")));
  b.register("tokei", b.box("tokei", [0.4, 0.4, 0.1], [2.4, 1.8, 4.5], b.mat("#c0b090")));
  b.register("nisshi", b.box("nisshi", [0.4, 0.1, 0.3], [0.5, 0.6, 6.0], b.mat("#303030")));
  b.register("chabudai", b.box("chabudai", [1.0, 0.4, 1.0], [1.6, 0.2, 7.5], b.mat("#704020")));
  b.sign("hy-s", ["宿直室", "本日の宿直　一名　（見回り二回）"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#504020", fg: "#ffe8c0" });
  b.lamp("hy", [0, 2.4, 3.0], "#ffe0b0", 0.09, 6, true);
  b.lamp("hy", [0, 2.4, 7.0], "#ffe0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hy-hito", [0.0, 0, 8.4], { ...fig, cloth: "#06040a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hy-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
