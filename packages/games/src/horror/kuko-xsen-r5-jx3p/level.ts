import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜間閉鎖中の空港保安検査場（x=-3〜3, z=0〜11）。X線装置 xsen, モニター monita, ベルトコンベア beruto, 金属探知ゲート gate, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#9098a0");
  const wall = b.mat("#a0a8b0");
  const ceil = b.mat("#505860");
  b.room("kx", [0, 0, 5.5], 6, 11, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030405"), { locked: true, interactive: false });
  b.register("xsen", b.box("xsen", [1.0, 1.0, 2.4], [-1.8, 0.5, 3.5], b.mat("#404850")));
  b.register("monita", b.box("monita", [0.6, 0.4, 0.1], [-1.0, 1.2, 2.4], b.mat("#101820")));
  b.register("beruto", b.box("beruto", [0.8, 0.2, 3.0], [1.0, 0.5, 5], b.mat("#202428")));
  b.register("gate", b.box("gate", [1.0, 2.2, 0.2], [0, 1.1, 8], b.mat("#c0c8d0")));
  b.sign("kx-s", ["保安検査場", "閉鎖中　（深夜帯の　検査は　行いません）"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#384050", fg: "#e8f4ff" });
  b.lamp("kx", [0, 2.8, 3.3], "#e0f0ff", 0.09, 6, true);
  b.lamp("kx", [0, 2.8, 7.699999999999999], "#e0f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kx-hito", [0.0, 0, 9.8], { ...fig, cloth: "#06080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kx-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
