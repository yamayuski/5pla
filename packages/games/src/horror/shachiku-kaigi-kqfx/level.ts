import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜のオフィス（x=-3〜3, z=0〜10）。モニター monitor4、会議用スピーカー speaker2、自席の資料 shiryo2、コーヒーメーカー coffee、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#80848c");
  const wall = b.mat("#a0a4ac");
  const ceil = b.mat("#60646c");
  b.room("sg", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#202428"), { locked: true, interactive: false });
  b.register("monitor4", b.box("monitor4", [1.2, 0.7, 0.1], [0, 1.3, 3], b.mat("#202830")));
  b.register("speaker2", b.box("speaker2", [0.4, 0.15, 0.4], [1.2, 0.9, 3], b.mat("#303030")));
  b.register("shiryo2", b.box("shiryo2", [0.5, 0.05, 0.4], [-1.2, 0.9, 3], b.mat("#f0f0e8")));
  b.register("coffee", b.box("coffee", [0.4, 0.5, 0.4], [-2.5, 0.9, 7], b.mat("#404048")));
  b.sign("sg-s", ["第二会議室", "オンライン会議中"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#2060c0", fg: "#ffffff" });
  b.lamp("sg", [0, 2.4, 3.0], "#d8e8ff", 0.09, 6, true);
  b.lamp("sg", [0, 2.4, 7.0], "#d8e8ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("buka", [1.8, 0, 8.4], { ...fig, cloth: "#303038", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("buka2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
