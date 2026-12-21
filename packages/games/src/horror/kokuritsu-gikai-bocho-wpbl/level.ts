import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 市議会の議場（x=-3〜3, z=0〜11）。議長席 gicho、議事録 gijiroku、投票ボタン touhyo、傍聴席の柵 bochoseki、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#483828");
  const wall = b.mat("#68503a");
  const ceil = b.mat("#382818");
  b.room("gi", [0, 0, 5.5], 6, 11, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#18100a"), { locked: true, interactive: false });
  b.register("gicho", b.box("gicho", [2.0, 1.4, 0.9], [0, 0.7, 9.5], b.mat("#503020")));
  b.register("gijiroku", b.box("gijiroku", [0.5, 0.05, 0.4], [0.4, 0.92, 3], b.mat("#e8e0c8")));
  b.register("touhyo", b.box("touhyo", [0.8, 0.9, 0.5], [-2.2, 0.45, 5.5], b.mat("#403830")));
  b.register("bochoseki", b.box("bochoseki", [2.6, 1.0, 0.1], [1.6, 0.5, 7], b.mat("#604830")));
  b.sign("gk3-s", ["本会議", "全会一致"], [0.8, 0.4], [-2.0, 2.4, 10.9], Math.PI, { bg: "#302010", fg: "#e8d098" });
  b.lamp("gi", [0, 3.0, 3], "#e0c090", 0.1, 6, true);
  b.lamp("gi", [0, 3.0, 8], "#d0b080", 0.08, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("giin", [-2.0, 0, 9.0], { ...fig, cloth: "#181410", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("giin2", [0, 0, 10.2], { ...fig, cloth: "#080604", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
