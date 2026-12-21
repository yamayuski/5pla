import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** シェアハウスの共有部（x=-3〜3, z=0〜12）。冷蔵庫 reizouko, 洗濯機 sentaku, 玄関の靴棚 kutsu, 当番表 touban。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#d0c8b8");
  const wall = b.mat("#c8c0b0");
  const ceil = b.mat("#706850");
  b.room("sh", [0, 0, 6.0], 6, 12, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010101"), { locked: true, interactive: false });
  b.register("reizouko", b.box("reizouko", [0.8, 1.8, 0.7], [-2.5, 0.9, 3], b.mat("#e0e0e0")));
  b.register("sentaku", b.box("sentaku", [0.7, 0.9, 0.7], [2.5, 0.45, 5], b.mat("#c8c8d0")));
  b.register("kutsu", b.box("kutsu", [1.4, 0.8, 0.4], [-2.2, 0.4, 8], b.mat("#806040")));
  b.register("touban", b.box("touban", [0.1, 0.7, 0.5], [2.95, 1.6, 10], b.mat("#f0f0c0")));
  b.sign("sh-s", ["共有キッチン", "他人の　食べ物には　触れない　（絶対）"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#605840", fg: "#fff8e0" });
  b.lamp("sh", [0, 2.5, 3.5999999999999996], "#f0e8d0", 0.09, 6, true);
  b.lamp("sh", [0, 2.5, 8.399999999999999], "#f0e8d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sh-hito", [0.0, 0, 10.4], { ...fig, cloth: "#0a0806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sh-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
