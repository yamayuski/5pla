import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 鉄工所の溶接ブース（x=-3.5〜3.5, z=0〜13）。溶接台 yousetsu, ガスボンベ bombe, 面 men, 鉄板 teppan, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5650");
  const wall = b.mat("#6a665e");
  const ceil = b.mat("#2a2824");
  b.room("yj", [0, 0, 6.5], 7, 13, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040404"), { locked: true, interactive: false });
  b.register("yousetsu", b.box("yousetsu", [1.6, 0.9, 0.9], [-2.4, 0.45, 3], b.mat("#505458")));
  b.register("bombe", b.box("bombe", [0.4, 1.4, 0.4], [2.8, 0.7, 5], b.mat("#b03020")));
  b.register("men", b.box("men", [0.4, 0.4, 0.3], [-2.6, 1.2, 8], b.mat("#202428")));
  b.register("teppan", b.box("teppan", [2.0, 1.6, 0.1], [2.2, 0.8, 10.5], b.mat("#707478")));
  b.sign("yj-s", ["溶接ブース", "作業中　遮光面を　着用のこと"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#503820", fg: "#ffe0a0" });
  b.lamp("yj", [0, 3.8, 3.9], "#ffb060", 0.09, 6, true);
  b.lamp("yj", [0, 3.8, 9.1], "#ffb060", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yj-hito", [0.0, 0, 11.8], { ...fig, cloth: "#0a0806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yj-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
