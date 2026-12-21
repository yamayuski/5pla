import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** サービスエリアの仮眠室（x=-2.5〜2.5, z=0〜10）。仮眠ベッド bed7、自販機 jihan5、案内モニター annai、窓 mado10、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a4048");
  const wall = b.mat("#566068");
  const ceil = b.mat("#2c3238");
  b.room("ta", [0, 0, 5.0], 5, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#101418"), { locked: true, interactive: false });
  b.register("bed7", b.box("bed7", [1.0, 0.4, 2.0], [-1.6, 0.2, 4], b.mat("#304860")));
  b.register("jihan5", b.box("jihan5", [0.8, 1.8, 0.7], [2.0, 0.9, 5.5], b.mat("#c03030")));
  b.register("annai", b.box("annai", [1.0, 0.6, 0.1], [2.45, 1.8, 8], b.mat("#103050")));
  b.register("mado10", b.box("mado10", [2.0, 1.0, 0.05], [0, 1.5, 9.85], b.mat("#182838")));
  b.sign("ta-s", ["SA", "次のSAまで　0km"], [0.8, 0.4], [0, 2.3, 9.9], Math.PI, { bg: "#106030", fg: "#ffffff" });
  b.lamp("ta", [0, 2.4, 3], "#c0d0e0", 0.1, 5, true);
  b.lamp("ta", [0, 2.4, 7], "#b8c8d8", 0.08, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("untenshu", [1.7, 0, 8.6], { ...fig, cloth: "#383838", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("untenshu2", [0, 0, 9.2], { ...fig, cloth: "#101010", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
