import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 免許センターの検査ブース（x=-3〜3, z=0〜10）。視力検査機 shiryoku, 受付窓口 madoguchi, 番号表示 bangou, 待合椅子 isu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b8c4b0");
  const wall = b.mat("#c8d4c0");
  const ceil = b.mat("#788070");
  b.room("mk", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040604"), { locked: true, interactive: false });
  b.register("shiryoku", b.box("shiryoku", [0.5, 0.4, 0.4], [-1.0, 1.2, 2.5], b.mat("#505860")));
  b.register("madoguchi", b.box("madoguchi", [1.6, 1.0, 0.2], [2.4, 1.0, 4], b.mat("#708078")));
  b.register("bangou", b.box("bangou", [0.8, 0.3, 0.1], [-2.6, 2.0, 6], b.mat("#202020")));
  b.register("isu", b.box("isu", [1.8, 0.5, 0.5], [1.6, 0.25, 8], b.mat("#406040")));
  b.sign("mk-s", ["検査ブース", "視力検査　片目ずつ　輪の切れ目を　お答えください"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#506850", fg: "#f0ffe8" });
  b.lamp("mk", [0, 2.4, 3.0], "#e8ffe0", 0.09, 6, true);
  b.lamp("mk", [0, 2.4, 7.0], "#e8ffe0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("mk-hito", [0.0, 0, 8.8], { ...fig, cloth: "#080a08", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("mk-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
