import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山道のバス停と待合小屋（x=-3〜3, z=0〜11）。公衆電話 denwa, 時刻表 jikoku, ベンチ bench, 貼り紙 harigami, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5448");
  const wall = b.mat("#5a6458");
  const ceil = b.mat("#1a2018");
  b.room("kd", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060806"), { locked: true, interactive: false });
  b.register("denwa", b.box("denwa", [0.5, 1.4, 0.5], [-2.3, 0.7, 3], b.mat("#406040")));
  b.register("jikoku", b.box("jikoku", [0.6, 0.5, 0.04], [2.9, 1.5, 4.8], b.mat("#e0e0d0")));
  b.register("bench", b.box("bench", [1.6, 0.5, 0.5], [2.0, 0.25, 7], b.mat("#806840")));
  b.register("harigami", b.box("harigami", [0.3, 0.4, 0.02], [-2.9, 1.4, 9.4], b.mat("#e8e0b0")));
  b.sign("kd-s", ["待合小屋", "最終バス　出発済"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#243020", fg: "#e0ffd0" });
  b.lamp("kd", [0, 2.4, 3.3], "#d0f0c0", 0.09, 6, true);
  b.lamp("kd", [0, 2.4, 7.699999999999999], "#d0f0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kosyu-hito", [-1.5, 0, 8.6], { ...fig, cloth: "#0c120a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kosyu-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
