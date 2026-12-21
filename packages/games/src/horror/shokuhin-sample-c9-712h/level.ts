import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 工房の作業場（x=-3〜3, z=0〜12）。作業台 daimaru, 型 gata, 棚 tana, 冷蔵庫 reizo, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c0b090");
  const wall = b.mat("#d0c0a0");
  const ceil = b.mat("#605838");
  b.room("sh", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050403"), { locked: true, interactive: false });
  b.register("daimaru", b.box("daimaru", [1.8, 0.9, 0.9], [-1.6, 0.45, 3], b.mat("#b09870")));
  b.register("gata", b.box("gata", [0.8, 0.2, 0.8], [1.8, 0.9, 5], b.mat("#c8c8c0")));
  b.register("tana", b.box("tana", [0.4, 1.8, 2.0], [2.7, 0.9, 7.5], b.mat("#8a7048")));
  b.register("reizo", b.box("reizo", [1.0, 1.8, 0.8], [-2.4, 0.9, 9], b.mat("#d0d8d8")));
  b.sign("sh-s", ["工房", "サンプル　食べられません"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#604020", fg: "#fff0c0" });
  b.lamp("sh", [0, 2.8, 3.5999999999999996], "#ffe0a0", 0.09, 6, true);
  b.lamp("sh", [0, 2.8, 8.399999999999999], "#ffe0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sh-hito", [0.0, 0, 10.4], { ...fig, cloth: "#0a0806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sh-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
