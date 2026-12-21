import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 住宅街の路地（x=-3〜3, z=0〜16）。防犯灯の柱 gaitou, 電柱 denchu, ゴミ集積所 gomi2, 自販機 jihan2, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#303848");
  const wall = b.mat("#202838");
  const ceil = b.mat("#181c24");
  b.room("bg", [0, 0, 8.0], 6, 16, 6.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 6.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#04060a"), { locked: true, interactive: false });
  b.register("gaitou", b.box("gaitou", [0.2, 4.0, 0.2], [-2.6, 2.0, 4], b.mat("#505050")));
  b.register("denchu", b.box("denchu", [0.3, 5.0, 0.3], [2.6, 2.5, 7], b.mat("#6a5a40")));
  b.register("gomi2", b.box("gomi2", [0.8, 0.8, 0.6], [-2.4, 0.4, 10], b.mat("#306050")));
  b.register("jihan2", b.box("jihan2", [0.8, 1.8, 0.7], [2.5, 0.9, 12], b.mat("#2060a0")));
  b.sign("bg-s", ["路地", "夜間　街灯　点検中"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#304060", fg: "#e8f0ff" });
  b.lamp("bg", [0, 5.8, 4.8], "#ffe8a0", 0.09, 6, true);
  b.lamp("bg", [0, 5.8, 11.2], "#ffe8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("gaitou-hito", [1.5, 0, 13.0], { ...fig, cloth: "#10141c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("gaitou-hito2", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
