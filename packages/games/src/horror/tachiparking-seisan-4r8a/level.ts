import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 立体駐車場の管理室（x=-2.5〜2.5, z=0〜10）。精算機 seisan9、モニター mon7、ゲートバー gate3、鍵箱 kagi4、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#585850");
  const wall = b.mat("#78786c");
  const ceil = b.mat("#484840");
  b.room("pk", [0, 0, 5.0], 5, 10, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#1c1c18"), { locked: true, interactive: false });
  b.register("seisan9", b.box("seisan9", [0.7, 1.4, 0.5], [-2.0, 0.7, 4], b.mat("#304050")));
  b.register("mon7", b.box("mon7", [1.2, 0.7, 0.1], [0.6, 1.5, 9.8], b.mat("#103018")));
  b.register("gate3", b.box("gate3", [1.8, 0.1, 0.1], [1.0, 1.0, 5.5], b.mat("#e0c020")));
  b.register("kagi4", b.box("kagi4", [0.6, 0.6, 0.15], [2.4, 1.5, 7], b.mat("#505850")));
  b.sign("pk-s", ["満車", "FULL"], [0.7, 0.35], [-1.2, 2.1, 9.9], Math.PI, { bg: "#c02020", fg: "#ffe0e0" });
  b.lamp("pk", [0, 2.3, 3], "#d8e0c0", 0.1, 5, true);
  b.lamp("pk", [0, 2.3, 7], "#c8d0b0", 0.08, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("unten", [1.8, 0, 8.5], { ...fig, cloth: "#383830", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("unten2", [0, 0, 9.2], { ...fig, cloth: "#101008", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
