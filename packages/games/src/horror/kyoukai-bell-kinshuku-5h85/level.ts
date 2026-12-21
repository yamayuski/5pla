import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 小さな教会（x=-3〜3, z=0〜13）。祭壇 altar, 長椅子 nagaisu, 鐘の綱 tsuna, 告解室 kokai, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#403c48");
  const wall = b.mat("#585468");
  const ceil = b.mat("#201c28");
  b.room("kb", [0, 0, 6.5], 6, 13, 4.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060408"), { locked: true, interactive: false });
  b.register("altar", b.box("altar", [1.6, 1.0, 0.6], [0, 0.5, 11.5], b.mat("#a09080")));
  b.register("nagaisu", b.box("nagaisu", [1.8, 0.5, 0.5], [-2.0, 0.25, 5], b.mat("#5a4030")));
  b.register("tsuna", b.box("tsuna", [0.1, 3.0, 0.1], [2.6, 1.5, 3.5], b.mat("#a08050")));
  b.register("kokai", b.box("kokai", [1.0, 2.0, 1.0], [2.4, 1.0, 8], b.mat("#483830")));
  b.sign("kb-s", ["教会", "夜の礼拝　どなたでも"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#605078", fg: "#f8f0ff" });
  b.lamp("kb", [0, 4.0, 3.9], "#d8c8ff", 0.09, 6, true);
  b.lamp("kb", [0, 4.0, 9.1], "#d8c8ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shisai", [-1.4, 0, 9.4], { ...fig, cloth: "#101010", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shisai2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
