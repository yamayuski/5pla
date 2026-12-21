import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 路面電車の車庫（x=-3〜3, z=0〜14）。電車の車体 densha, 点検ピット pit, 運転台の鍵箱 kagi, 時刻表 jikoku, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#606462");
  const wall = b.mat("#505452");
  const ceil = b.mat("#242624");
  b.room("sh", [0, 0, 7.0], 6, 14, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010101"), { locked: true, interactive: false });
  b.register("densha", b.box("densha", [1.8, 2.4, 6.0], [1.8, 1.2, 6], b.mat("#486058")));
  b.register("pit", b.box("pit", [1.2, 0.1, 3.0], [-1.8, 0.05, 4], b.mat("#101010")));
  b.register("kagi", b.box("kagi", [0.5, 0.6, 0.2], [-2.8, 1.4, 8], b.mat("#707868")));
  b.register("jikoku", b.box("jikoku", [0.8, 0.6, 0.1], [-2.0, 1.6, 12.8], b.mat("#e8e8d8")));
  b.sign("sh-s", ["車庫", "入庫済み　乗務員は　降車の上　点検"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#242624", fg: "#e0e8d0" });
  b.lamp("sh", [0, 3.4, 4.2], "#e0e8d0", 0.09, 6, true);
  b.lamp("sh", [0, 3.4, 9.799999999999999], "#e0e8d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sh-hito", [0.0, 0, 12.2], { ...fig, cloth: "#040504", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sh-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
