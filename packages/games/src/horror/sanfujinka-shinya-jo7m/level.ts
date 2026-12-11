import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 産院の新生児室（x=-3〜3, z=0〜11）。ベビーベッド bebi, 沐浴槽 mokuyoku, ナースコール nurse, 窓 mado, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#e0d8d0");
  const wall = b.mat("#f4ece4");
  const ceil = b.mat("#c0b8b0");
  b.room("sf", [0, 0, 5.5], 6, 11, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#201c18"), { locked: true, interactive: false });
  b.register("bebi", b.box("bebi", [1.4, 0.6, 0.7], [-2.2, 0.3, 4], b.mat("#f0e8e0")));
  b.register("mokuyoku", b.box("mokuyoku", [0.8, 0.5, 0.6], [2.4, 0.25, 4], b.mat("#c8d8e0")));
  b.register("nurse", b.box("nurse", [0.2, 0.2, 0.1], [2.9, 1.2, 7], b.mat("#e04040")));
  b.register("mado", b.box("mado", [1.2, 1.2, 0.05], [-2.9, 1.6, 8], b.mat("#203040")));
  b.sign("sf-s", ["新生児室", "面会時間外　立入禁止"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#d0809a", fg: "#ffffff" });
  b.lamp("sf", [0, 2.5, 3.3], "#fff4e8", 0.09, 6, true);
  b.lamp("sf", [0, 2.5, 7.699999999999999], "#fff4e8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("haha", [-1.8, 0, 9.0], { ...fig, cloth: "#a09898", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("haha2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
