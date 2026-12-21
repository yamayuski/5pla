import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 川を行く屋形船の座敷（x=-3〜3, z=0〜12）。お膳 ozen, 提灯 chochin, 座布団 zabuton, 窓障子 shoji, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a4838");
  const wall = b.mat("#7a5848");
  const ceil = b.mat("#2a1c14");
  b.room("yb", [0, 0, 6.0], 6, 12, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080604"), { locked: true, interactive: false });
  b.register("ozen", b.box("ozen", [0.8, 0.3, 0.5], [-1.6, 0.15, 3], b.mat("#503020")));
  b.register("chochin", b.box("chochin", [0.4, 0.5, 0.4], [2.5, 1.4, 5], b.mat("#d03020")));
  b.register("zabuton", b.box("zabuton", [0.5, 0.1, 0.5], [-2.3, 0.05, 7.5], b.mat("#a04050")));
  b.register("shoji", b.box("shoji", [0.1, 1.2, 1.4], [2.95, 1.2, 9], b.mat("#e8d8b8")));
  b.sign("yb-s", ["座敷", "宴会　貸切　二十名"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#482818", fg: "#ffe8c8" });
  b.lamp("yb", [0, 2.1999999999999997, 3.5999999999999996], "#ffb070", 0.09, 6, true);
  b.lamp("yb", [0, 2.1999999999999997, 8.399999999999999], "#ffb070", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yakata-kyaku", [1.4, 0, 9.4], { ...fig, cloth: "#180c08", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yakata-kyaku2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
