import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 閉店後のボウリング場の1レーン（x=-3〜3, z=0〜18）。ボール返却 henkyaku, ピン pin, スコアモニター score, 靴棚 kutsu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a6a40");
  const wall = b.mat("#605848");
  const ceil = b.mat("#14141c");
  b.room("bw", [0, 0, 9.0], 6, 18, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#04040a"), { locked: true, interactive: false });
  b.register("henkyaku", b.box("henkyaku", [0.8, 0.8, 0.6], [-2.2, 0.4, 3], b.mat("#d03030")));
  b.register("pin", b.box("pin", [0.2, 0.5, 0.2], [0, 0.25, 14], b.mat("#f0f0f0")));
  b.register("score", b.box("score", [1.0, 0.6, 0.1], [2.6, 2.0, 5], b.mat("#101830")));
  b.register("kutsu", b.box("kutsu", [1.2, 1.4, 0.4], [2.4, 0.7, 9], b.mat("#704830")));
  b.sign("bw-s", ["ボウリング場", "最終ゲーム　レーン　十三"], [0.9, 0.45], [0, 2.3, 17.9], Math.PI, { bg: "#30281c", fg: "#ffe8c0" });
  b.lamp("bw", [0, 3.8, 5.3999999999999995], "#ffe8c0", 0.09, 6, true);
  b.lamp("bw", [0, 3.8, 12.6], "#ffe8c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("bw-hito", [0.0, 0, 15.0], { ...fig, cloth: "#0c0c10", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("bw-hito2", [0, 0, 17.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
