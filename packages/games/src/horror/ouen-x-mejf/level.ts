import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 高校の応援団部室（x=-3〜3, z=0〜11）。大太鼓 taiko, 団旗 danki, 学ランのロッカー locker, 練習表 hyou, 廊下の出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a7060");
  const wall = b.mat("#605848");
  const ceil = b.mat("#2a2418");
  b.room("oe", [0, 0, 5.5], 6, 11, 3, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("taiko", b.box("taiko", [1.0, 0.8, 0.7], [-1.6, 0.4, 3], b.mat("#8a3020")));
  b.register("danki", b.box("danki", [0.1, 2.2, 0.1], [2.6, 1.1, 5], b.mat("#c0a040")));
  b.register("locker", b.box("locker", [1.6, 1.8, 0.5], [-2.2, 0.9, 7.5], b.mat("#5a6a5a")));
  b.register("hyou", b.box("hyou", [0.9, 0.6, 0.1], [1.4, 1.5, 10.9], b.mat("#d0c8a8")));
  b.sign("oe-s", ["部室", "声を　出せ　止まるな　止まれば　呼ばれる"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#2a2418", fg: "#f0e0b0" });
  b.lamp("oe", [0, 2.8, 3.3], "#f0e0b0", 0.09, 6, true);
  b.lamp("oe", [0, 2.8, 7.699999999999999], "#f0e0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("oe-hito", [0.0, 0, 9.4], { ...fig, cloth: "#060504", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("oe-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
