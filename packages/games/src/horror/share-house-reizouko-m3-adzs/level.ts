import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古い一軒家のシェアハウス共用キッチン（x=-3〜3, z=0〜10）。共用冷蔵庫 reizouko, 当番表 touban, ゴミ箱 gomi, 食卓 shokutaku, 勝手口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8c0a8");
  const wall = b.mat("#d8d0b8");
  const ceil = b.mat("#a09880");
  b.room("sh", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080806"), { locked: true, interactive: false });
  b.register("reizouko", b.box("reizouko", [0.9, 1.8, 0.7], [2.2, 0.9, 2.5], b.mat("#e0e0e0")));
  b.register("touban", b.box("touban", [0.8, 0.5, 0.05], [-2.9, 1.5, 4.5], b.mat("#f0e8c8")));
  b.register("gomi", b.box("gomi", [0.4, 0.6, 0.4], [-2.3, 0.3, 7], b.mat("#506050")));
  b.register("shokutaku", b.box("shokutaku", [1.6, 0.7, 1.0], [0, 0.35, 6], b.mat("#8a6a48")));
  b.sign("sh-s", ["共用キッチン", "住人　五名　（定員）"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#a09070", fg: "#101008" });
  b.lamp("sh", [0, 2.4, 3.0], "#fff4d0", 0.09, 6, true);
  b.lamp("sh", [0, 2.4, 7.0], "#fff4d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sh-hito", [-1.8, 0, 8.6], { ...fig, cloth: "#16120c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sh-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
