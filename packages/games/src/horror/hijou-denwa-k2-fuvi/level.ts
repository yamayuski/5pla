import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 高速道路の路肩と非常電話ボックス（x=-2.5〜2.5, z=0〜16）。非常電話 denwa, 三角表示板 sankaku, ガードレール guard, 距離標 hyoushiki, 路肩の出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#303438");
  const wall = b.mat("#383c40");
  const ceil = b.mat("#101214");
  b.room("hj", [0, 0, 8.0], 5, 16, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010102"), { locked: true, interactive: false });
  b.register("denwa", b.box("denwa", [0.5, 1.2, 0.5], [-2.1, 0.6, 3], b.mat("#e0a020")));
  b.register("sankaku", b.box("sankaku", [0.6, 0.6, 0.1], [1.5, 0.3, 6], b.mat("#d02020")));
  b.register("guard", b.box("guard", [0.1, 0.7, 4.0], [2.4, 0.35, 10], b.mat("#a0a0a0")));
  b.register("hyoushiki", b.box("hyoushiki", [0.4, 0.8, 0.1], [-2.2, 0.4, 12], b.mat("#2060a0")));
  b.sign("hj-s", ["路肩", "本線への　歩行者　立入禁止"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#203040", fg: "#e0f0ff" });
  b.lamp("hj", [0, 2.8, 4.8], "#ffb040", 0.09, 6, true);
  b.lamp("hj", [0, 2.8, 11.2], "#ffb040", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hj-hito", [0.0, 0, 14.6], { ...fig, cloth: "#04060a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hj-hito2", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
