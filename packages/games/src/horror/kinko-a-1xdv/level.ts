import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 地方の信用金庫のロビーと金庫室前（x=-2〜2, z=0〜10）。夜間金庫 yakan, 番号札機 bangou, 記帳台 kichodai, 金庫扉 kinko, 通用口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a8a898");
  const wall = b.mat("#8a8a78");
  const ceil = b.mat("#1e1e18");
  b.room("kk", [0, 0, 5.0], 4, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("yakan", b.box("yakan", [0.6, 0.6, 0.3], [-1.9, 1.2, 2.2], b.mat("#707880")));
  b.register("bangou", b.box("bangou", [0.4, 1.2, 0.4], [1.6, 0.6, 4.0], b.mat("#8a9a8a")));
  b.register("kichodai", b.box("kichodai", [1.0, 0.9, 0.5], [-1.4, 0.45, 6.2], b.mat("#8a6a4a")));
  b.register("kinko", b.box("kinko", [1.8, 2.2, 0.3], [0.0, 1.1, 9.6], b.mat("#5a6068")));
  b.sign("kk-s", ["ロビー", "営業時間外の　ご入金は　夜間金庫へ"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#1e1e18", fg: "#f0f0d0" });
  b.lamp("kk", [0, 2.5999999999999996, 3.0], "#f0f0d0", 0.09, 6, true);
  b.lamp("kk", [0, 2.5999999999999996, 7.0], "#f0f0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kk-hito", [0.0, 0, 8.0], { ...fig, cloth: "#030300", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kk-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
