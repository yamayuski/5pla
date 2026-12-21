import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古い旅籠の客室（x=-3〜3, z=0〜10）。布団 futon2, 湯たんぽ yutanpo, 行灯 andon3, 枕元の手紙 tegami, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5848");
  const wall = b.mat("#806a58");
  const ceil = b.mat("#2c2018");
  b.room("yt", [0, 0, 5.0], 6, 10, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080604"), { locked: true, interactive: false });
  b.register("futon2", b.box("futon2", [1.4, 0.25, 2.0], [-1.4, 0.12, 3.5], b.mat("#a89888")));
  b.register("yutanpo", b.box("yutanpo", [0.4, 0.15, 0.3], [-1.4, 0.3, 4.8], b.mat("#c08040")));
  b.register("andon3", b.box("andon3", [0.4, 0.8, 0.4], [2.5, 0.4, 5], b.mat("#f0d090")));
  b.register("tegami", b.box("tegami", [0.3, 0.02, 0.2], [2.5, 0.95, 8], b.mat("#f0f0e0")));
  b.sign("yt-s", ["客室", "旅籠　一泊　あなた一人"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#483828", fg: "#ffe8c8" });
  b.lamp("yt", [0, 2.3, 3.0], "#ffc890", 0.09, 6, true);
  b.lamp("yt", [0, 2.3, 7.0], "#ffc890", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yuta-hito", [1.6, 0, 7.8], { ...fig, cloth: "#c8b8a8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yuta-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
