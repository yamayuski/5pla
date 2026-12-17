import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** リサイクル選別施設（x=-3〜3, z=0〜14）。ベルトコンベア belt, 回収コンテナ kontena, 制御盤 seigyo, 圧縮機 assyuku, 搬出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a8078");
  const wall = b.mat("#8a9088");
  const ceil = b.mat("#3a403a");
  b.room("rc", [0, 0, 7.0], 6, 14, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020302"), { locked: true, interactive: false });
  b.register("belt", b.box("belt", [1.0, 0.5, 8.0], [-1.5, 0.25, 6], b.mat("#303030")));
  b.register("kontena", b.box("kontena", [1.4, 1.2, 1.4], [2.0, 0.6, 3], b.mat("#3a5a8a")));
  b.register("seigyo", b.box("seigyo", [0.8, 1.4, 0.4], [2.6, 0.7, 8], b.mat("#a0a8a0")));
  b.register("assyuku", b.box("assyuku", [1.6, 1.8, 1.6], [1.2, 0.9, 12], b.mat("#6a6a70")));
  b.sign("rc-s", ["選別ライン", "異物混入　注意　（私物の持ち込み禁止）"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#e0c020", fg: "#101010" });
  b.lamp("rc", [0, 3.8, 4.2], "#d8f0d0", 0.09, 6, true);
  b.lamp("rc", [0, 3.8, 9.799999999999999], "#d8f0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("rc-hito", [0.0, 0, 12.4], { ...fig, cloth: "#06080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("rc-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
