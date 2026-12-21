import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 小学校の職員室（x=-3〜3, z=0〜10）。職員室の電話 denwa9、連絡網 renrakumou、出席簿 shusseki、先生の机 tsukue3、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#9a9078");
  const wall = b.mat("#bcb298");
  const ceil = b.mat("#6c6450");
  b.room("sks", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#242010"), { locked: true, interactive: false });
  b.register("denwa9", b.box("denwa9", [0.3, 0.2, 0.3], [-2.2, 0.95, 3], b.mat("#303030")));
  b.register("renrakumou", b.box("renrakumou", [0.5, 0.6, 0.04], [-2.9, 1.5, 5], b.mat("#e0d8c0")));
  b.register("shusseki", b.box("shusseki", [0.4, 0.04, 0.3], [2.3, 0.95, 4], b.mat("#e8e0c8")));
  b.register("tsukue3", b.box("tsukue3", [1.4, 0.8, 0.8], [2.0, 0.4, 7], b.mat("#806040")));
  b.sign("sks-s", ["職員室", "宿直　一名"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#608060", fg: "#ffffff" });
  b.lamp("sks", [0, 2.4, 3.0], "#f0e8c0", 0.09, 6, true);
  b.lamp("sks", [0, 2.4, 7.0], "#f0e8c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sensei", [0.2, 0, 8.6], { ...fig, cloth: "#a09060", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sensei2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
