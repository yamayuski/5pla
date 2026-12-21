import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の河口のサイクリングロード（x=-3〜3, z=0〜18 の直線路）。自転車 bike, 道標 michishirube, ライト light, 休憩所 kyuukei, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#404850");
  const wall = b.mat("#485058");
  const ceil = b.mat("#0c1018");
  b.room("cy", [0, 0, 9.0], 6, 18, 5.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 5.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#02040a"), { locked: true, interactive: false });
  b.register("bike", b.box("bike", [0.2, 1.0, 1.6], [-0.5, 0.5, 0.5], b.mat("#404850")));
  b.register("michishirube", b.box("michishirube", [0.4, 1.2, 0.05], [2.6, 0.6, 5], b.mat("#e8e8e0")));
  b.register("light", b.box("light", [0.2, 0.2, 0.2], [0.0, 1.0, 0.4], b.mat("#f0f0a0")));
  b.register("kyuukei", b.box("kyuukei", [1.6, 2.0, 1.0], [-2.4, 1.0, 13], b.mat("#605850")));
  b.sign("cy-s", ["サイクリングロード", "河口まで　残り　四キロ　（引き返せません）"], [0.9, 0.45], [0, 2.3, 17.9], Math.PI, { bg: "#303840", fg: "#e0f0ff" });
  b.lamp("cy", [0, 4.8, 5.3999999999999995], "#c0d8f0", 0.09, 6, true);
  b.lamp("cy", [0, 4.8, 12.6], "#c0d8f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("cy-hito", [0.0, 0, 15.0], { ...fig, cloth: "#080c10", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("cy-hito2", [0, 0, 17.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
