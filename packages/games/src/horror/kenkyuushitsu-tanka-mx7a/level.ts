import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 大学の共同研究室（x=-3〜3, z=0〜10）。測定装置 sokutei、実験ノート notebook、ホワイトボード board2、薬品棚 yakuhin、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#707870");
  const wall = b.mat("#909890");
  const ceil = b.mat("#586058");
  b.room("kt", [0, 0, 5.0], 6, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#1c221c"), { locked: true, interactive: false });
  b.register("sokutei", b.box("sokutei", [1.2, 1.2, 0.8], [-2.0, 0.6, 4], b.mat("#808890")));
  b.register("notebook", b.box("notebook", [0.5, 0.04, 0.4], [2.0, 0.95, 3], b.mat("#e8e8e0")));
  b.register("board2", b.box("board2", [2.6, 1.2, 0.05], [0, 1.6, 9.8], b.mat("#f0f0f0")));
  b.register("yakuhin", b.box("yakuhin", [1.6, 1.8, 0.5], [2.2, 0.9, 6.5], b.mat("#a0a890")));
  b.sign("kt-s", ["研究室", "実験中　入室注意"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#c0a020", fg: "#201000" });
  b.lamp("kt", [0, 2.5999999999999996, 3.0], "#d8f0e0", 0.09, 6, true);
  b.lamp("kt", [0, 2.5999999999999996, 7.0], "#d8f0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kenkyuusha", [-1.6, 0, 8.8], { ...fig, cloth: "#e0e0e0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kenkyuusha2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
