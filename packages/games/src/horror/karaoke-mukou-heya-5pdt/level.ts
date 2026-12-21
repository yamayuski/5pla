import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** カラオケボックスの廊下と個室（x=-3〜3, z=0〜12）。個室の戸 heya3, モニター monitor4, マイク mic, 受付電話 uketsuke3, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a2a5a");
  const wall = b.mat("#3a1a4a");
  const ceil = b.mat("#2a1a3a");
  b.room("kr2", [0, 0, 6.0], 5, 12, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050308"), { locked: true, interactive: false });
  b.register("heya3", b.box("heya3", [1.0, 2.0, 0.1], [-1.5, 1.0, 4], b.mat("#5a4a6a")));
  b.register("monitor4", b.box("monitor4", [1.2, 0.7, 0.2], [2.0, 1.4, 5], b.mat("#101020")));
  b.register("mic", b.box("mic", [0.1, 0.3, 0.1], [-2.0, 0.85, 7.5], b.mat("#2a2a2a")));
  b.register("uketsuke3", b.box("uketsuke3", [0.4, 0.3, 0.3], [2.0, 0.95, 8.5], b.mat("#c0c0c0")));
  b.sign("kr2-s", ["廊下", "本日　フリータイム"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#8a2a8a", fg: "#ffffff" });
  b.lamp("kr2", [0, 2.5, 3.5999999999999996], "#e060c0", 0.09, 6, true);
  b.lamp("kr2", [0, 2.5, 8.399999999999999], "#e060c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("utau", [0, 0, 9.6], { ...fig, cloth: "#2a2030", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("utau2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
