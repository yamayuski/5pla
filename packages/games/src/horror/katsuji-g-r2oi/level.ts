import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 小さな活版印刷所（x=-3〜3, z=0〜12）。活字ケース case, 組版台 kumi, 印刷機 press, 校正刷りの束 kosei, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#706a58");
  const wall = b.mat("#585040");
  const ceil = b.mat("#2a2820");
  b.room("kt", [0, 0, 6.0], 6, 12, 3, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("case", b.box("case", [2.0, 1.0, 0.6], [-1.6, 0.5, 2.6], b.mat("#6a5638")));
  b.register("kumi", b.box("kumi", [1.2, 0.9, 0.8], [2.0, 0.45, 5.5], b.mat("#5a4a34")));
  b.register("press", b.box("press", [1.0, 1.6, 1.0], [-2.0, 0.8, 8], b.mat("#303838")));
  b.register("kosei", b.box("kosei", [0.4, 0.1, 0.3], [1.5, 0.9, 9.5], b.mat("#e8e0d0")));
  b.sign("kt-s", ["印刷所", "誤植は　現実に　なる"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#2a2820", fg: "#e8dcb0" });
  b.lamp("kt", [0, 2.8, 3.5999999999999996], "#e8dcb0", 0.09, 6, true);
  b.lamp("kt", [0, 2.8, 8.399999999999999], "#e8dcb0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kt-hito", [0.0, 0, 10.6], { ...fig, cloth: "#080808", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kt-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
