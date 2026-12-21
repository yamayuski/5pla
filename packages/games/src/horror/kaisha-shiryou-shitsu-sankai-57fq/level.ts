import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 本社ビル地下の資料室（x=-3〜3, z=0〜13）。書庫 shoko, 稟議書 ringi, 判子 hanko, 蛍光灯 tube, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5a58");
  const wall = b.mat("#6a6a68");
  const ceil = b.mat("#20201e");
  b.room("ks", [0, 0, 6.5], 6, 13, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060606"), { locked: true, interactive: false });
  b.register("shoko", b.box("shoko", [2.0, 2.0, 0.5], [-1.6, 1.0, 3.5], b.mat("#808078")));
  b.register("ringi", b.box("ringi", [0.4, 0.1, 0.3], [2.5, 0.9, 5.5], b.mat("#e8e0d0")));
  b.register("hanko", b.box("hanko", [0.1, 0.15, 0.1], [-2.4, 0.9, 9.5], b.mat("#c02020")));
  b.register("tube", b.box("tube", [1.2, 0.08, 0.08], [0.0, 2.3, 6], b.mat("#f0f0f8")));
  b.sign("ks-s", ["資料室", "保存期間　永久"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#303034", fg: "#f0f4ff" });
  b.lamp("ks", [0, 2.3, 3.9], "#e8f0f8", 0.09, 6, true);
  b.lamp("ks", [0, 2.3, 9.1], "#e8f0f8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kaisha-hito", [-1.7, 0, 10.6], { ...fig, cloth: "#0c0c10", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kaisha-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
