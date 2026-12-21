import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** カラオケボックスの廊下の個室（x=-3〜3, z=0〜10）。モニター monitor5、マイク mic、予約履歴 rireki、ソファ sofa2、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a2840");
  const wall = b.mat("#5a4062");
  const ceil = b.mat("#241830");
  b.room("ky3", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0610"), { locked: true, interactive: false });
  b.register("monitor5", b.box("monitor5", [1.6, 0.9, 0.1], [0, 1.5, 9.8], b.mat("#101020")));
  b.register("mic", b.box("mic", [0.1, 0.2, 0.1], [0.6, 0.95, 5], b.mat("#303030")));
  b.register("rireki", b.box("rireki", [0.6, 0.4, 0.05], [-2.9, 1.5, 4], b.mat("#e0e0e0")));
  b.register("sofa2", b.box("sofa2", [2.0, 0.5, 0.8], [2.0, 0.25, 6], b.mat("#602030")));
  b.sign("ky3-s", ["個室", "清掃中　入室禁止"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#a02080", fg: "#ffffff" });
  b.lamp("ky3", [0, 2.4, 3.0], "#ff60c0", 0.09, 6, true);
  b.lamp("ky3", [0, 2.4, 7.0], "#ff60c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("utau", [-1.0, 0, 8.0], { ...fig, cloth: "#201828", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("utau2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
