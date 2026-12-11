import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 駅の遺失物センター（x=-3〜3, z=0〜11）。傘立て kasa, 預かり棚 azukari, 台帳 daicho, 鞄の山 kaban, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#808478");
  const wall = b.mat("#a0a498");
  const ceil = b.mat("#585c50");
  b.room("ws", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#14160e"), { locked: true, interactive: false });
  b.register("kasa", b.box("kasa", [0.8, 1.0, 0.8], [-2.3, 0.5, 4], b.mat("#303848")));
  b.register("azukari", b.box("azukari", [0.5, 1.8, 2.0], [2.7, 0.9, 4], b.mat("#7a6a50")));
  b.register("daicho", b.box("daicho", [0.5, 0.05, 0.4], [2.4, 0.95, 8], b.mat("#d8d0b0")));
  b.register("kaban", b.box("kaban", [1.0, 0.6, 0.8], [-2.2, 0.3, 8], b.mat("#504030")));
  b.sign("ws-s", ["遺失物", "預かり期限　三か月"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#406a8a", fg: "#ffffff" });
  b.lamp("ws", [0, 2.5999999999999996, 3.3], "#f0f0d0", 0.09, 6, true);
  b.lamp("ws", [0, 2.5999999999999996, 7.699999999999999], "#f0f0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("mochinushi", [1.6, 0, 9.2], { ...fig, cloth: "#383c40", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("mochinushi2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
