import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 図書館のカウンター裏（x=-3〜3, z=0〜11）。返却ポスト post2、貸出機 kashidashi、書架 shoka、館内放送 housou4、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a4a3a");
  const wall = b.mat("#7c6a54");
  const ceil = b.mat("#463828");
  b.room("th", [0, 0, 5.5], 6, 11, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#1c1610"), { locked: true, interactive: false });
  b.register("post2", b.box("post2", [0.8, 1.0, 0.5], [-2.5, 0.5, 4], b.mat("#304860")));
  b.register("kashidashi", b.box("kashidashi", [0.5, 0.4, 0.4], [1.0, 1.0, 3.5], b.mat("#c0c0b8")));
  b.register("shoka", b.box("shoka", [2.8, 2.4, 0.4], [1.0, 1.2, 7], b.mat("#503820")));
  b.register("housou4", b.box("housou4", [0.4, 0.3, 0.2], [0, 2.8, 10.8], b.mat("#303030")));
  b.sign("th-s", ["返却期限を　お守りください", "閉館　午後八時"], [0.9, 0.5], [0, 2.3, 10.9], Math.PI, { bg: "#204030", fg: "#f0f0d0" });
  b.lamp("th", [0, 2.8, 4], "#e0d0a8", 0.1, 6, true);
  b.lamp("th", [0, 2.8, 8], "#d8c8a0", 0.08, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("riyousha3", [-2.2, 0, 8.6], { ...fig, cloth: "#202020", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shisho", [0, 0, 10.0], { ...fig, cloth: "#0c0804", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
