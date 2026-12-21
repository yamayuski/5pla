import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 雑居ビルの整体院の施術室と受付（x=-2〜2, z=0〜10）。施術ベッド bed, 骨格図 kokkaku, 受付 uketsuke, タオル棚 towel, 非常口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c0b8a8");
  const wall = b.mat("#a0988a");
  const ceil = b.mat("#100e0a");
  b.room("st", [0, 0, 5.0], 4, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("bed", b.box("bed", [0.9, 0.6, 2.0], [-1.0, 0.3, 3.0], b.mat("#d8d0c0")));
  b.register("kokkaku", b.box("kokkaku", [0.8, 1.4, 0.1], [1.8, 1.5, 4.6], b.mat("#e8e0d0")));
  b.register("uketsuke", b.box("uketsuke", [1.6, 1.0, 0.6], [-0.6, 0.5, 6.4], b.mat("#8a7a6a")));
  b.register("towel", b.box("towel", [0.8, 1.6, 0.4], [1.6, 0.8, 8.2], b.mat("#c8c0b0")));
  b.sign("st-s", ["施術室", "当院　深夜　最終　受付　一名様"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#100e0a", fg: "#fff0d8" });
  b.lamp("st", [0, 2.5999999999999996, 3.0], "#fff0d8", 0.09, 6, true);
  b.lamp("st", [0, 2.5999999999999996, 7.0], "#fff0d8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("st-hito", [0.0, 0, 8.4], { ...fig, cloth: "#030200", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("st-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
