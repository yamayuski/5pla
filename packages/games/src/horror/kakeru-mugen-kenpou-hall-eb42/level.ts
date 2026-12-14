import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 町の公民館の和室ホール（x=-3〜3, z=0〜13）。ラジカセ radio, 鏡 kagami, 座布団 zabuton, 出席簿 shusseki, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5a48");
  const wall = b.mat("#6a6a52");
  const ceil = b.mat("#201e14");
  b.room("kh", [0, 0, 6.5], 6, 13, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060604"), { locked: true, interactive: false });
  b.register("radio", b.box("radio", [0.4, 0.3, 0.2], [-2.4, 0.2, 3], b.mat("#808080")));
  b.register("kagami", b.box("kagami", [2.0, 1.4, 0.04], [0.0, 1.2, 12.9], b.mat("#b0c0c8")));
  b.register("zabuton", b.box("zabuton", [0.5, 0.08, 0.5], [2.2, 0.04, 6], b.mat("#a06060")));
  b.register("shusseki", b.box("shusseki", [0.3, 0.04, 0.2], [-2.3, 0.5, 9], b.mat("#e8e0d0")));
  b.sign("kh-s", ["掲示板", "本日の受講　六名"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#383828", fg: "#fff8d8" });
  b.lamp("kh", [0, 2.5999999999999996, 3.9], "#fff0c0", 0.09, 6, true);
  b.lamp("kh", [0, 2.5999999999999996, 9.1], "#fff0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kouminkan-hito", [-1.7, 0, 10.4], { ...fig, cloth: "#12120a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kouminkan-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
