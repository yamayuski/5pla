import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 雪に埋もれた、民家の玄関と土間（x=-3〜3, z=0〜11）。スコップ shovel, 玄関の戸 genkan, ストーブ stove, 雪の山 yuki, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a0a8b0");
  const wall = b.mat("#b8c0c8");
  const ceil = b.mat("#606870");
  b.room("yk", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0c1018"), { locked: true, interactive: false });
  b.register("shovel", b.box("shovel", [0.1, 1.4, 0.3], [-2.6, 0.7, 3], b.mat("#a07040")));
  b.register("genkan", b.box("genkan", [1.0, 1.8, 0.1], [2.0, 0.9, 5], b.mat("#604830")));
  b.register("stove", b.box("stove", [0.6, 0.8, 0.6], [-2.4, 0.4, 7.5], b.mat("#303030")));
  b.register("yuki", b.box("yuki", [1.6, 0.8, 1.0], [2.3, 0.4, 9], b.mat("#e8f0f8")));
  b.sign("yk-s", ["土間", "豪雪　除雪　夜通し"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#808890", fg: "#102030" });
  b.lamp("yk", [0, 2.4, 3.3], "#ffd8a0", 0.09, 6, true);
  b.lamp("yk", [0, 2.4, 7.699999999999999], "#ffd8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yuki-onna", [1.6, 0, 8.8], { ...fig, cloth: "#f0f4f8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yuki-onna2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
