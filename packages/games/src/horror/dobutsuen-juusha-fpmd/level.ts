import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 動物園の獣舎裏通路（x=-3.5〜3.5, z=0〜11）。檻 cage、給餌台 feeder、飼育日誌 diary、水槽 trough、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#585048");
  const wall = b.mat("#7a7468");
  const ceil = b.mat("#625a50");
  b.room("zoo", [0, 0, 5.5], 7, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#304830"), { locked: true, interactive: false });
  b.register("cage", b.box("cage", [2.0, 1.8, 0.1], [-2.6, 0.9, 3], b.mat("#383838")));
  b.register("feeder", b.box("feeder", [1.0, 0.9, 0.6], [2.8, 0.45, 4], b.mat("#6a5a40")));
  b.register("diary", b.box("diary", [0.6, 0.05, 0.4], [2.8, 0.95, 8], b.mat("#403028")));
  b.register("trough", b.box("trough", [1.4, 0.4, 0.5], [-2.8, 0.2, 8], b.mat("#505860")));
  b.sign("ration", ["本日の給餌", "０　頭"], [0.8, 0.4], [0, 2.0, 10.9], Math.PI, { bg: "#101810", fg: "#c0ff90" });
  b.lamp("zoo", [0, 2.5, 4], "#ffe0a0", 0.22, 8, true);
  b.lamp("zoo", [0, 2.5, 8], "#ffd890", 0.18, 8, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("keeper", [2.8, 0, 6.2], { ...fig, cloth: "#3a5a3a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("beast", [0, 0, 10.2], { ...fig, cloth: "#302820", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
