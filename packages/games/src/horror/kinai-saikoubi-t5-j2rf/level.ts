import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 旅客機のキャビン後方（x=-2〜2, z=0〜13）。座席 zaseki, 非常ドア hijodoa, ギャレー galley, トイレ toire, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#484c58");
  const wall = b.mat("#585c68");
  const ceil = b.mat("#24262c");
  b.room("kn", [0, 0, 6.5], 4, 13, 2.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020203"), { locked: true, interactive: false });
  b.register("zaseki", b.box("zaseki", [1.6, 0.9, 0.6], [-1.2, 0.45, 3], b.mat("#304070")));
  b.register("hijodoa", b.box("hijodoa", [0.1, 1.6, 1.0], [1.9, 0.9, 5], b.mat("#c0c0c8")));
  b.register("galley", b.box("galley", [1.0, 1.6, 0.7], [-1.4, 0.8, 8], b.mat("#9098a0")));
  b.register("toire", b.box("toire", [0.9, 2.0, 0.9], [1.4, 1.0, 10], b.mat("#d0d0d8")));
  b.sign("kn-s", ["機内", "シートベルト着用　サイン　点灯中　（機内　巡航中）"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#303440", fg: "#d8e4ff" });
  b.lamp("kn", [0, 2.0, 3.9], "#c0d0ff", 0.09, 6, true);
  b.lamp("kn", [0, 2.0, 9.1], "#c0d0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kn-hito", [0.0, 0, 11.6], { ...fig, cloth: "#04040a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kn-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
