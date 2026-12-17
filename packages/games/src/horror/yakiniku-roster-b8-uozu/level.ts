import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ごみ焼却場の制御室とピット（x=-5〜5, z=0〜16）。炉モニター monitor2, ピットの窓 pit, クレーン操作盤 crane, 排気計 haiki, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5a50");
  const wall = b.mat("#7a6a60");
  const ceil = b.mat("#2a1a10");
  b.room("ys", [0, 0, 8.0], 10, 16, 4.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 10, 4.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010000"), { locked: true, interactive: false });
  b.register("monitor2", b.box("monitor2", [1.6, 1.0, 0.2], [-2, 1.5, 3], b.mat("#101010")));
  b.register("pit", b.box("pit", [3.0, 1.2, 0.1], [0, 2.0, 10], b.mat("#304050")));
  b.register("crane", b.box("crane", [1.0, 1.0, 0.8], [3.5, 0.5, 6], b.mat("#707060")));
  b.register("haiki", b.box("haiki", [0.4, 0.5, 0.1], [-4.8, 1.8, 12], b.mat("#d0c090")));
  b.sign("ys-s", ["制御室", "焼却炉　運転中　（立入禁止　炉内）"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#c04010", fg: "#fff0e0" });
  b.lamp("ys", [0, 4.3, 4.8], "#ff9060", 0.09, 6, true);
  b.lamp("ys", [0, 4.3, 11.2], "#ff9060", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ys-hito", [0.0, 0, 14.4], { ...fig, cloth: "#0a0400", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ys-hito2", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
