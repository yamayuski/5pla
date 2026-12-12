import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** スナックの店内（x=-3〜3, z=0〜11）。カウンター counter2, ボトル棚 bottle, カラオケ機 karaoke2, ボックス席 box, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a2a30");
  const wall = b.mat("#7a3a42");
  const ceil = b.mat("#3a1a20");
  b.room("sc", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0e0608"), { locked: true, interactive: false });
  b.register("counter2", b.box("counter2", [3.0, 1.0, 0.6], [0, 0.5, 3], b.mat("#4a2a18")));
  b.register("bottle", b.box("bottle", [2.0, 1.8, 0.3], [-1.5, 0.9, 10.7], b.mat("#3a2a20")));
  b.register("karaoke2", b.box("karaoke2", [0.6, 1.2, 0.5], [2.6, 0.6, 6], b.mat("#202028")));
  b.register("box", b.box("box", [1.2, 0.8, 1.6], [-2.2, 0.4, 7.5], b.mat("#8a3a40")));
  b.sign("sc-s", ["スナック", "準備中"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#c04050", fg: "#ffffff" });
  b.lamp("sc", [0, 2.5999999999999996, 3.3], "#ffb0b8", 0.09, 6, true);
  b.lamp("sc", [0, 2.5999999999999996, 7.699999999999999], "#ffb0b8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("mama", [1.8, 0, 8.6], { ...fig, cloth: "#b04060", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("mama2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
