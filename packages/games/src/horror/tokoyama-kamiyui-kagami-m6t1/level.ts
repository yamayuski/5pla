import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 町の床屋の店内（x=-3〜3, z=0〜10）。三面鏡 kagami, 椅子 isu, 洗面台 senmen, 剃刀 kamisori, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a7068");
  const wall = b.mat("#7a8078");
  const ceil = b.mat("#262a26");
  b.room("tk", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060808"), { locked: true, interactive: false });
  b.register("kagami", b.box("kagami", [1.8, 1.5, 0.1], [-1.0, 1.4, 0.15], b.mat("#b8c8d0")));
  b.register("isu", b.box("isu", [0.7, 1.0, 0.7], [-1.0, 0.5, 2.2], b.mat("#703030")));
  b.register("senmen", b.box("senmen", [0.9, 0.5, 0.5], [2.4, 0.6, 4.5], b.mat("#d8d8d8")));
  b.register("kamisori", b.box("kamisori", [0.3, 0.05, 0.1], [2.4, 0.9, 7], b.mat("#c0c0c8")));
  b.sign("tk-s", ["床屋", "本日休業　理容　やまなか"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#3c4038", fg: "#f4fff4" });
  b.lamp("tk", [0, 2.4, 3.0], "#e8f0e8", 0.09, 6, true);
  b.lamp("tk", [0, 2.4, 7.0], "#e8f0e8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("toko-hito", [1.6, 0, 7.4], { ...fig, cloth: "#101410", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("toko-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
