import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 仮設住宅団地の通路（x=-3〜3, z=0〜18）。管理棟 kanri, 水場 mizuba, 郵便受け post, 号室札 gou, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8878");
  const wall = b.mat("#9a9888");
  const ceil = b.mat("#4a4838");
  b.room("kj", [0, 0, 9.0], 6, 18, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020202"), { locked: true, interactive: false });
  b.register("kanri", b.box("kanri", [1.6, 1.6, 0.8], [-2.4, 0.8, 3], b.mat("#8a9a8a")));
  b.register("mizuba", b.box("mizuba", [0.8, 0.9, 0.6], [2.4, 0.45, 7], b.mat("#7a8a90")));
  b.register("post", b.box("post", [0.4, 1.0, 0.3], [-2.6, 0.5, 11], b.mat("#a0a0a0")));
  b.register("gou", b.box("gou", [0.8, 0.4, 0.05], [2.7, 1.8, 14], b.mat("#f0f0e0")));
  b.sign("kj-s", ["仮設住宅", "見回り表　全戸　不在確認済み"], [0.9, 0.45], [0, 2.3, 17.9], Math.PI, { bg: "#3060a0", fg: "#f8f8f0" });
  b.lamp("kj", [0, 3.8, 5.3999999999999995], "#f0f0d0", 0.09, 6, true);
  b.lamp("kj", [0, 3.8, 12.6], "#f0f0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kj-hito", [0.0, 0, 16.4], { ...fig, cloth: "#08080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kj-hito2", [0, 0, 17.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
