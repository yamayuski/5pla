import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 病棟の廊下と病室（x=-2〜2, z=0〜16）。ナースコール nurse, ベッド bed, 点滴台 tenteki, カルテ karute, 階段扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c0c8c0");
  const wall = b.mat("#d0d8d0");
  const ceil = b.mat("#6a726a");
  b.room("kc", [0, 0, 8.0], 4, 16, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010202"), { locked: true, interactive: false });
  b.register("nurse", b.box("nurse", [0.3, 0.3, 0.1], [1.6, 1.2, 4], b.mat("#e0e0e0")));
  b.register("bed", b.box("bed", [1.0, 0.5, 2.0], [-1.0, 0.25, 8], b.mat("#e8e8f0")));
  b.register("tenteki", b.box("tenteki", [0.1, 1.8, 0.1], [0.5, 0.9, 6], b.mat("#909090")));
  b.register("karute", b.box("karute", [0.5, 0.1, 0.4], [1.6, 0.9, 11], b.mat("#c0b090")));
  b.sign("kc-s", ["病棟", "呼び出し　（全室　空床）"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#c04060", fg: "#fff0f4" });
  b.lamp("kc", [0, 2.5999999999999996, 4.8], "#d0f0e0", 0.09, 6, true);
  b.lamp("kc", [0, 2.5999999999999996, 11.2], "#d0f0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kc-hito", [0.0, 0, 14.4], { ...fig, cloth: "#08080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kc-hito2", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
