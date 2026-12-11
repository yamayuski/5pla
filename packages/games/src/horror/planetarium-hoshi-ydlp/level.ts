import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** プラネタリウムのドーム内（x=-3〜3, z=0〜10）。投影機 tooei、客席 kyakuseki、解説台 kaisetsu、天井の星 dome9、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#14182a");
  const wall = b.mat("#1c2240");
  const ceil = b.mat("#0c1020");
  b.room("pl", [0, 0, 5.0], 6, 10, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#04060c"), { locked: true, interactive: false });
  b.register("tooei", b.cylinder("tooei", 0.4, 1.0, [0, 0.5, 5.5], b.mat("#303848")));
  b.register("kyakuseki", b.box("kyakuseki", [3.0, 0.8, 0.6], [0, 0.4, 3], b.mat("#401820")));
  b.register("kaisetsu", b.box("kaisetsu", [0.8, 1.0, 0.5], [-2.0, 0.5, 8], b.mat("#403028")));
  b.register("dome9", b.box("dome9", [3.0, 0.05, 3.0], [0, 3.1, 6], b.mat("#101830")));
  b.sign("pl-s", ["秋の星座", "ペガスス・アンドロメダ"], [0.9, 0.4], [0, 2.2, 9.9], Math.PI, { bg: "#101840", fg: "#c0d8ff" });
  b.lamp("pl", [0, 3.0, 3], "#6080c0", 0.08, 5, true);
  b.lamp("pl", [0, 3.0, 7], "#4060a0", 0.06, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kyaku", [-2.2, 0, 8.4], { ...fig, cloth: "#202838", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kyaku2", [0, 0, 9.2], { ...fig, cloth: "#080a14", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
