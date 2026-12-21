import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** バス営業所の車庫（x=-4〜4, z=0〜14）。バス basu, 点呼台 tenko, 運賃箱 unchin, 洗車ブラシ burashi, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#606468");
  const wall = b.mat("#707478");
  const ceil = b.mat("#303438");
  b.room("bs", [0, 0, 7.0], 8, 14, 4.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 4.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030304"), { locked: true, interactive: false });
  b.register("basu", b.box("basu", [2.4, 2.6, 6.0], [-2.6, 1.3, 5], b.mat("#306090")));
  b.register("tenko", b.box("tenko", [1.0, 1.0, 0.5], [2.6, 0.5, 3], b.mat("#807860")));
  b.register("unchin", b.box("unchin", [0.4, 0.8, 0.4], [2.8, 0.4, 7.5], b.mat("#909890")));
  b.register("burashi", b.box("burashi", [0.6, 2.0, 0.6], [2.5, 1.0, 10.5], b.mat("#404850")));
  b.sign("bs-s", ["営業所", "最終便の　運転手は　点呼を受けること"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#305070", fg: "#e0f0ff" });
  b.lamp("bs", [0, 4.0, 4.2], "#e0f0ff", 0.09, 6, true);
  b.lamp("bs", [0, 4.0, 9.799999999999999], "#e0f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("bs-un", [0.0, 0, 12.5], { ...fig, cloth: "#080a0c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("bs-un2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
