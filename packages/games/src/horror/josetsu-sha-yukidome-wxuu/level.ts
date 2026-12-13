import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 道路維持の詰所（x=-3〜3, z=0〜11）。無線 musen, 路線図 rosen, 軍手 gunte, ストーブ stove, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a6468");
  const wall = b.mat("#6a747a");
  const ceil = b.mat("#20282c");
  b.room("jy", [0, 0, 5.5], 6, 11, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060a0c"), { locked: true, interactive: false });
  b.register("musen", b.box("musen", [0.4, 0.3, 0.25], [-2.2, 0.9, 3], b.mat("#303838")));
  b.register("rosen", b.box("rosen", [0.8, 0.6, 0.05], [2.9, 1.5, 4.8], b.mat("#d8dcd0")));
  b.register("gunte", b.box("gunte", [0.3, 0.05, 0.2], [-2.4, 0.8, 7], b.mat("#c0a040")));
  b.register("stove", b.box("stove", [0.6, 0.8, 0.6], [2.3, 0.4, 8.8], b.mat("#504038")));
  b.sign("jy-s", ["詰所", "除雪出動　待機中"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#2c3840", fg: "#f0f8ff" });
  b.lamp("jy", [0, 2.5, 3.3], "#e8f0f8", 0.09, 6, true);
  b.lamp("jy", [0, 2.5, 7.699999999999999], "#e8f0f8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yuki-hito", [1.6, 0, 8.4], { ...fig, cloth: "#1a2024", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yuki-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
