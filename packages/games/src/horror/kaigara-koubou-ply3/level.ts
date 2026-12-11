import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 海辺の貝殻細工工房（x=-3〜3, z=0〜10）。貝殻の山 kaigara、細工台 saiku、巻貝 maki、小さな鏡 kagami5、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#80a0a8");
  const wall = b.mat("#a8c8d0");
  const ceil = b.mat("#587880");
  b.room("kg2", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#182428"), { locked: true, interactive: false });
  b.register("kaigara", b.box("kaigara", [1.6, 0.6, 1.0], [-2.0, 0.3, 3.5], b.mat("#e8d8c8")));
  b.register("saiku", b.box("saiku", [1.4, 0.9, 0.7], [2.0, 0.45, 4.5], b.mat("#b0a088")));
  b.register("maki", b.box("maki", [0.2, 0.2, 0.2], [1.6, 1.0, 4.5], b.mat("#f0e0d0")));
  b.register("kagami5", b.box("kagami5", [0.4, 0.6, 0.05], [-2.9, 1.4, 7], b.mat("#a0b8c0")));
  b.sign("kg2-s", ["貝殻工房", "仕上げ　夜なべ"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#4080a0", fg: "#ffffff" });
  b.lamp("kg2", [0, 2.4, 3.0], "#e0f8f8", 0.09, 6, true);
  b.lamp("kg2", [0, 2.4, 7.0], "#e0f8f8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("jukunen", [0.8, 0, 8.4], { ...fig, cloth: "#c0d0d8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("jukunen2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
