import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 車庫の内部（x=-3〜3, z=0〜13）。車両の乗降口 densha, 運転台 untenndai, 整備ピット pit, 吊り革 tsurikawa, 事務所の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#585850");
  const wall = b.mat("#686860");
  const ceil = b.mat("#282820");
  b.room("rs", [0, 0, 6.5], 6, 13, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020202"), { locked: true, interactive: false });
  b.register("densha", b.box("densha", [1.4, 2.2, 5.0], [-1.8, 1.1, 5.0], b.mat("#c08040")));
  b.register("untenndai", b.box("untenndai", [0.6, 1.0, 0.5], [2.4, 0.5, 3.0], b.mat("#303030")));
  b.register("pit", b.box("pit", [1.2, 0.1, 2.0], [2.0, 0.05, 7.5], b.mat("#101010")));
  b.register("tsurikawa", b.box("tsurikawa", [1.0, 0.1, 0.1], [-1.8, 1.8, 9.5], b.mat("#d0d0c0")));
  b.sign("rs-s", ["車庫", "最終　入庫　車両　確認"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#403830", fg: "#f0f0d0" });
  b.lamp("rs", [0, 3.4, 3.9], "#e0e0c0", 0.09, 6, true);
  b.lamp("rs", [0, 3.4, 9.1], "#e0e0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("rs-hito", [0.0, 0, 11.4], { ...fig, cloth: "#08080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("rs-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
