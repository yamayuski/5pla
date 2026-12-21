import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 無人島の浜辺と小屋（x=-3〜3, z=0〜13）。焚き火跡 takibi, 寝床 nedoko, 流木 ryuuboku, 古い日誌 nisshi, 小屋の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6048");
  const wall = b.mat("#7a7058");
  const ceil = b.mat("#101418");
  b.room("hc", [0, 0, 6.5], 6, 13, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020406"), { locked: true, interactive: false });
  b.register("takibi", b.box("takibi", [0.8, 0.3, 0.8], [0.0, 0.15, 3], b.mat("#302018")));
  b.register("nedoko", b.box("nedoko", [0.9, 0.2, 2.0], [-2.0, 0.1, 6], b.mat("#907850")));
  b.register("ryuuboku", b.box("ryuuboku", [2.0, 0.4, 0.4], [1.8, 0.2, 8], b.mat("#8a7a60")));
  b.register("nisshi", b.box("nisshi", [0.4, 0.05, 0.3], [-1.0, 0.8, 10], b.mat("#d0c090")));
  b.sign("hc-s", ["小屋", "漂着者　名簿　　第十四日目"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#504830", fg: "#f8f0d0" });
  b.lamp("hc", [0, 3.0, 3.9], "#ff9040", 0.09, 6, true);
  b.lamp("hc", [0, 3.0, 9.1], "#ff9040", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hc-hito", [0.0, 0, 11.6], { ...fig, cloth: "#08080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hc-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
