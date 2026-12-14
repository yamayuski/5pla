import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山頂の電波塔の機械室（x=-3〜3, z=0〜12）。送信機 sou, 配電盤 haiden, 梯子 hashigo, 点検記録 kiroku, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5058");
  const wall = b.mat("#5a6068");
  const ceil = b.mat("#181c20");
  b.room("kt", [0, 0, 6.0], 6, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040608"), { locked: true, interactive: false });
  b.register("sou", b.box("sou", [1.2, 1.8, 0.6], [-1.8, 0.9, 3.5], b.mat("#505860")));
  b.register("haiden", b.box("haiden", [0.8, 1.6, 0.3], [2.7, 0.8, 5.5], b.mat("#707880")));
  b.register("hashigo", b.box("hashigo", [0.5, 2.6, 0.1], [-2.6, 1.3, 9], b.mat("#907048")));
  b.register("kiroku", b.box("kiroku", [0.4, 0.05, 0.3], [2.5, 0.9, 10.8], b.mat("#e8e8d8")));
  b.sign("kt-s", ["機械室", "送信出力　異常なし"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#242c34", fg: "#e0f0ff" });
  b.lamp("kt", [0, 3.1999999999999997, 3.5999999999999996], "#c0e0ff", 0.09, 6, true);
  b.lamp("kt", [0, 3.1999999999999997, 8.399999999999999], "#c0e0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kouju-hito", [1.7, 0, 9.4], { ...fig, cloth: "#0c1014", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kouju-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
