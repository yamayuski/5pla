import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ゲームセンターのプリクラコーナー（x=-3〜3, z=0〜12）。撮影ブース booth2, 落書きブース rakugaki, クレーン機 crane, 両替機 ryougae, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a090b0");
  const wall = b.mat("#b0a0c0");
  const ceil = b.mat("#403850");
  b.room("pk", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020204"), { locked: true, interactive: false });
  b.register("booth2", b.box("booth2", [1.6, 2.2, 1.6], [-2.0, 1.1, 3], b.mat("#f0a0d0")));
  b.register("rakugaki", b.box("rakugaki", [1.0, 1.4, 0.6], [2.2, 0.7, 5], b.mat("#d080c0")));
  b.register("crane", b.box("crane", [1.2, 1.8, 1.0], [-2.2, 0.9, 7.5], b.mat("#60a0d0")));
  b.register("ryougae", b.box("ryougae", [0.6, 1.4, 0.5], [2.4, 0.7, 9.5], b.mat("#808080")));
  b.sign("pk-s", ["プリクラコーナー", "撮影は　二人まで"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#503060", fg: "#ffe0f8" });
  b.lamp("pk", [0, 2.8, 3.5999999999999996], "#ffd0f0", 0.09, 6, true);
  b.lamp("pk", [0, 2.8, 8.399999999999999], "#ffd0f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("pk-hito", [0.0, 0, 10.6], { ...fig, cloth: "#0a060c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("pk-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
