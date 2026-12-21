import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 公民館ホールの古書即売会（x=-3〜3, z=0〜13）。平台 hiradai, 文庫の箱 bunko, 会計机 kaikei, 全集の棚 zenshu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7a60");
  const wall = b.mat("#6a5c46");
  const ceil = b.mat("#2e261a");
  b.room("sk", [0, 0, 6.5], 6, 13, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020100"), { locked: true, interactive: false });
  b.register("hiradai", b.box("hiradai", [2.0, 0.8, 1.0], [-1.6, 0.4, 3], b.mat("#7a5a3a")));
  b.register("bunko", b.box("bunko", [0.8, 0.5, 0.5], [2.5, 0.25, 5.5], b.mat("#9a8a6a")));
  b.register("kaikei", b.box("kaikei", [1.4, 0.9, 0.7], [-2.0, 0.45, 8.5], b.mat("#5a4a34")));
  b.register("zenshu", b.box("zenshu", [0.5, 2.2, 2.0], [2.6, 1.1, 10.5], b.mat("#4a3a28")));
  b.sign("sk-s", ["即売会", "最終日　一冊　百円　読んだら　戻れません"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#2e261a", fg: "#f0e0b0" });
  b.lamp("sk", [0, 3.1999999999999997, 3.9], "#f0e0b0", 0.09, 6, true);
  b.lamp("sk", [0, 3.1999999999999997, 9.1], "#f0e0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sk-hito", [0.0, 0, 11.4], { ...fig, cloth: "#080604", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sk-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
