import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 駅前のバスロータリーの待合所（x=-3〜3, z=0〜12）。時刻表 jikoku, ベンチ bench, 運賃表示 unchin, バス停の標識 hyoushiki, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#484850");
  const wall = b.mat("#60606c");
  const ceil = b.mat("#202028");
  b.room("br", [0, 0, 6.0], 6, 12, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040408"), { locked: true, interactive: false });
  b.register("jikoku", b.box("jikoku", [0.6, 0.8, 0.05], [-2.8, 1.5, 3], b.mat("#d8d8d0")));
  b.register("bench", b.box("bench", [1.8, 0.4, 0.5], [1.8, 0.2, 5], b.mat("#6a5a48")));
  b.register("unchin", b.box("unchin", [0.6, 0.2, 0.05], [-2.7, 2.2, 7.5], b.mat("#202020")));
  b.register("hyoushiki", b.box("hyoushiki", [0.1, 2.4, 0.1], [2.7, 1.2, 9.5], b.mat("#c0c0c0")));
  b.sign("br-s", ["待合所", "終バス　二十三時四十分　発"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#303040", fg: "#e8f4ff" });
  b.lamp("br", [0, 2.5, 3.5999999999999996], "#c0e0ff", 0.09, 6, true);
  b.lamp("br", [0, 2.5, 8.399999999999999], "#c0e0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("bus-kyaku", [1.6, 0, 9.6], { ...fig, cloth: "#101018", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("bus-kyaku2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
