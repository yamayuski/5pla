import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ペットホテル（x=-3〜3, z=0〜10）。ケージ列 cage, 餌棚 esa, 監視モニター monita, 診察台 shinsatsu, 裏口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8c0a8");
  const wall = b.mat("#d8d0b8");
  const ceil = b.mat("#6a6048");
  b.room("ph", [0, 0, 5.0], 6, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030302"), { locked: true, interactive: false });
  b.register("cage", b.box("cage", [0.8, 0.8, 3.0], [-2.4, 0.4, 3.0], b.mat("#909090")));
  b.register("esa", b.box("esa", [1.2, 1.6, 0.5], [2.4, 0.8, 4.5], b.mat("#a08050")));
  b.register("monita", b.box("monita", [0.6, 0.4, 0.1], [0.0, 1.5, 2.0], b.mat("#202020")));
  b.register("shinsatsu", b.box("shinsatsu", [1.0, 0.9, 0.6], [2.0, 0.45, 7.5], b.mat("#c0c8c0")));
  b.sign("ph-s", ["ペットホテル", "夜間　静かに　お願いします"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#604020", fg: "#fff0d0" });
  b.lamp("ph", [0, 2.5999999999999996, 3.0], "#fff4d8", 0.09, 6, true);
  b.lamp("ph", [0, 2.5999999999999996, 7.0], "#fff4d8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ph-hito", [0.0, 0, 8.4], { ...fig, cloth: "#06040a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ph-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
