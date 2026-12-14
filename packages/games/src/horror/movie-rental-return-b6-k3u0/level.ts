import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 閉店後のレンタルビデオ店（x=-3〜3, z=0〜14）。返却ボックス box1, カウンター counter, 棚 tana, モニター monitor, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#58587a");
  const wall = b.mat("#686888");
  const ceil = b.mat("#282838");
  b.room("mv", [0, 0, 7.0], 6, 14, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040408"), { locked: true, interactive: false });
  b.register("box1", b.box("box1", [0.8, 1.0, 0.5], [-2.3, 0.5, 2], b.mat("#404858")));
  b.register("counter", b.box("counter", [2.2, 1.0, 0.7], [1.8, 0.5, 5], b.mat("#6a5a48")));
  b.register("tana", b.box("tana", [0.4, 1.8, 3.0], [-2.7, 0.9, 8], b.mat("#5a4a3a")));
  b.register("monitor", b.box("monitor", [0.8, 0.5, 0.4], [2.2, 1.3, 11], b.mat("#101018")));
  b.sign("mv-s", ["レンタルビデオ店", "本日の　営業は　終了しました"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#383858", fg: "#e0e0ff" });
  b.lamp("mv", [0, 2.5999999999999996, 4.2], "#d0d0ff", 0.09, 6, true);
  b.lamp("mv", [0, 2.5999999999999996, 9.799999999999999], "#d0d0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("mv-hito", [-1.8, 0, 11.4], { ...fig, cloth: "#0c0c14", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("mv-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
