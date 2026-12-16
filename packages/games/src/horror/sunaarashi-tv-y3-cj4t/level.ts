import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** アパートの居間（x=-3〜3, z=0〜9）。テレビ terebi, リモコン remokon, ちゃぶ台 chabu, 窓のカーテン curtain, 玄関 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a4840");
  const wall = b.mat("#5a5850");
  const ceil = b.mat("#26241e");
  b.room("sa", [0, 0, 4.5], 6, 9, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020201"), { locked: true, interactive: false });
  b.register("terebi", b.box("terebi", [1.2, 0.9, 0.8], [-1.4, 0.5, 3], b.mat("#101010")));
  b.register("remokon", b.box("remokon", [0.1, 0.03, 0.2], [0.5, 0.45, 4], b.mat("#202020")));
  b.register("chabu", b.box("chabu", [1.4, 0.4, 1.0], [0.5, 0.2, 5], b.mat("#705028")));
  b.register("curtain", b.box("curtain", [1.4, 1.8, 0.1], [2.6, 1.0, 7], b.mat("#605040")));
  b.sign("sa-s", ["居間", "本日の　放送は　終了しました"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#303028", fg: "#e0e8ff" });
  b.lamp("sa", [0, 2.1999999999999997, 2.6999999999999997], "#c8d8ff", 0.09, 6, true);
  b.lamp("sa", [0, 2.1999999999999997, 6.3], "#c8d8ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sa-hito", [0.0, 0, 7.8], { ...fig, cloth: "#06060a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sa-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
