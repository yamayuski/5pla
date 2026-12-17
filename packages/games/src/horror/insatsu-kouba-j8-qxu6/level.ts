import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 新聞印刷工場の輪転機フロア（x=-6〜6, z=0〜20）。輪転機 rinten, 刷り上がり tsumi, 版 han, 検版台 kenban, 搬出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6a70");
  const wall = b.mat("#7a7a80");
  const ceil = b.mat("#2a2a30");
  b.room("ik", [0, 0, 10.0], 12, 20, 6.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 12, 6.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010102"), { locked: true, interactive: false });
  b.register("rinten", b.box("rinten", [3.0, 3.0, 2.0], [-3, 1.5, 6], b.mat("#505868")));
  b.register("tsumi", b.box("tsumi", [1.0, 1.2, 1.0], [3, 0.6, 8], b.mat("#e0e0d0")));
  b.register("han", b.box("han", [0.1, 1.0, 0.8], [4.8, 1.0, 12], b.mat("#a0a0a0")));
  b.register("kenban", b.box("kenban", [1.6, 0.9, 0.8], [-4, 0.45, 14], b.mat("#8a8a80")));
  b.sign("ik-s", ["印刷工場", "朝刊　刷了　（誤植は　即時　回収）"], [0.9, 0.45], [0, 2.3, 19.9], Math.PI, { bg: "#202040", fg: "#f0f0ff" });
  b.lamp("ik", [0, 5.8, 6.0], "#e0e0ff", 0.09, 6, true);
  b.lamp("ik", [0, 5.8, 14.0], "#e0e0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ik-hito", [0.0, 0, 18.4], { ...fig, cloth: "#05050a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ik-hito2", [0, 0, 19.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
