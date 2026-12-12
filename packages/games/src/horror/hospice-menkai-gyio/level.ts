import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ホスピスの面会室（x=-3〜3, z=0〜12）。面会簿 menkaibo, 窓辺の椅子 isu3, 花瓶 kabin, 時計 tokei5, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c0b8a0");
  const wall = b.mat("#e0d8c0");
  const ceil = b.mat("#807860");
  b.room("hs2", [0, 0, 6.0], 6, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#201c10"), { locked: true, interactive: false });
  b.register("menkaibo", b.box("menkaibo", [0.4, 0.05, 0.3], [-2.4, 0.95, 3.5], b.mat("#e8e0c8")));
  b.register("isu3", b.box("isu3", [0.6, 0.9, 0.6], [2.4, 0.45, 5], b.mat("#806848")));
  b.register("kabin", b.box("kabin", [0.3, 0.5, 0.3], [-2.5, 0.95, 8], b.mat("#a0a8b0")));
  b.register("tokei5", b.box("tokei5", [0.4, 0.4, 0.1], [2.9, 2.0, 9], b.mat("#d8d0b8")));
  b.sign("hs2-s", ["面会室", "面会時間　終了"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#807050", fg: "#fff8e0" });
  b.lamp("hs2", [0, 2.5999999999999996, 3.5999999999999996], "#fff4d0", 0.09, 6, true);
  b.lamp("hs2", [0, 2.5999999999999996, 8.399999999999999], "#fff4d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("menkai-h", [-1.7, 0, 9.4], { ...fig, cloth: "#d8d0c0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("menkai-h2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
