import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** カラオケボックスの個室と廊下（x=-2〜2, z=0〜11）。モニター monitor, マイク mic, ソファ sofa, 内線 naisen, 個室の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#403050");
  const wall = b.mat("#504060");
  const ceil = b.mat("#201028");
  b.room("kh", [0, 0, 5.5], 4, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010003"), { locked: true, interactive: false });
  b.register("monitor", b.box("monitor", [1.2, 0.8, 0.1], [0.0, 1.5, 10.5], b.mat("#101830")));
  b.register("mic", b.box("mic", [0.1, 0.2, 0.1], [-1.0, 0.8, 3], b.mat("#303030")));
  b.register("sofa", b.box("sofa", [1.2, 0.6, 0.8], [1.4, 0.3, 6], b.mat("#601030")));
  b.register("naisen", b.box("naisen", [0.3, 0.3, 0.2], [-1.9, 1.2, 8], b.mat("#e0e0e0")));
  b.sign("kh-s", ["個室", "退室時間を　お守りください"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#301040", fg: "#f0c0ff" });
  b.lamp("kh", [0, 2.4, 3.3], "#e080f0", 0.09, 6, true);
  b.lamp("kh", [0, 2.4, 7.699999999999999], "#e080f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kh-hito", [0.0, 0, 9.4], { ...fig, cloth: "#050206", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kh-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
