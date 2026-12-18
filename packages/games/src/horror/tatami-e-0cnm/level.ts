import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古いアパートの六畳間と廊下（x=-2〜2, z=0〜10）。問題の畳 tatami, 押入れ oshiire, 古い卓袱台 chabudai, 窓 mado, 玄関 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5a40");
  const wall = b.mat("#4e4030");
  const ceil = b.mat("#242018");
  b.room("tt", [0, 0, 5.0], 4, 10, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020100"), { locked: true, interactive: false });
  b.register("tatami", b.box("tatami", [1.0, 0.05, 2.0], [0, 0.03, 3.5], b.mat("#8a7a50")));
  b.register("oshiire", b.box("oshiire", [1.2, 2.0, 0.6], [-1.4, 1.0, 5.5], b.mat("#6a5a40")));
  b.register("chabudai", b.box("chabudai", [1.0, 0.4, 1.0], [1.0, 0.2, 7], b.mat("#5a3a20")));
  b.register("mado", b.box("mado", [1.0, 1.0, 0.1], [0, 1.5, 9.9], b.mat("#101420")));
  b.sign("tt-s", ["六畳間", "畳は　勝手に　上げないでください　管理会社"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#242018", fg: "#f0d8a0" });
  b.lamp("tt", [0, 2.1999999999999997, 3.0], "#f0d8a0", 0.09, 6, true);
  b.lamp("tt", [0, 2.1999999999999997, 7.0], "#f0d8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tt-hito", [0.0, 0, 8.4], { ...fig, cloth: "#060402", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tt-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
