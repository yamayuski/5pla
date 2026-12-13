import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 個人タクシー営業所の事務所（x=-3〜3, z=0〜11）。無線機 musenki, 日報 nippou, 鍵箱 kagibako, 配車盤 haisha, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#585850");
  const wall = b.mat("#686860");
  const ceil = b.mat("#22221e");
  b.room("tk", [0, 0, 5.5], 6, 11, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060604"), { locked: true, interactive: false });
  b.register("musenki", b.box("musenki", [0.6, 0.3, 0.4], [-2.4, 0.9, 3], b.mat("#303030")));
  b.register("nippou", b.box("nippou", [0.4, 0.05, 0.3], [2.4, 0.9, 4.8], b.mat("#d8d0b8")));
  b.register("kagibako", b.box("kagibako", [0.5, 0.6, 0.2], [-2.8, 1.4, 7.5], b.mat("#406040")));
  b.register("haisha", b.box("haisha", [1.0, 0.7, 0.05], [2.9, 1.5, 9], b.mat("#d0d0c0")));
  b.sign("tk-s", ["営業所", "点呼　夜間　出庫前"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#383830", fg: "#fffff0" });
  b.lamp("tk", [0, 2.3, 3.3], "#f8f0a0", 0.09, 6, true);
  b.lamp("tk", [0, 2.3, 7.699999999999999], "#f8f0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("taku-kyaku", [-1.6, 0, 8.6], { ...fig, cloth: "#0c0c08", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("taku-kyaku2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
