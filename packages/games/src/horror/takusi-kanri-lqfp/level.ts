import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** タクシー営業所の事務所（x=-3〜3, z=0〜10）。配車無線機 musen11、運転日報 nippou、車庫の鍵箱 kagibako、仮眠室の扉 shimin、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#625c50");
  const wall = b.mat("#827c70");
  const ceil = b.mat("#4a4438");
  b.room("tk", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#1a160e"), { locked: true, interactive: false });
  b.register("musen11", b.box("musen11", [0.6, 0.4, 0.4], [-2.4, 1.0, 3], b.mat("#303030")));
  b.register("nippou", b.box("nippou", [0.5, 0.04, 0.4], [1.5, 0.95, 3.5], b.mat("#e8e0c8")));
  b.register("kagibako", b.box("kagibako", [0.6, 0.8, 0.2], [2.8, 1.3, 6], b.mat("#506050")));
  b.register("shimin", b.box("shimin", [0.9, 2.0, 0.1], [-2.4, 1.0, 8], b.mat("#605040")));
  b.sign("tk-s", ["営業所", "無事故　無違反"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#d0a020", fg: "#201000" });
  b.lamp("tk", [0, 2.4, 3.0], "#e8e0b0", 0.09, 6, true);
  b.lamp("tk", [0, 2.4, 7.0], "#e8e0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("untenshu", [1.8, 0, 8.6], { ...fig, cloth: "#383c40", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("untenshu2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
