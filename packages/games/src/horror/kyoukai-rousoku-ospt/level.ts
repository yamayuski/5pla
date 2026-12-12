import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 小さな教会堂の礼拝堂（x=-3〜3, z=0〜13）。燭台 shokudai, 長椅子 isu3, 説教台 setkyo, 告解室 kokai, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6258");
  const wall = b.mat("#8a8278");
  const ceil = b.mat("#4a4238");
  b.room("ky2", [0, 0, 6.5], 6, 13, 4.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0806"), { locked: true, interactive: false });
  b.register("shokudai", b.box("shokudai", [0.5, 1.6, 0.5], [-2.2, 0.8, 4], b.mat("#c8a040")));
  b.register("isu3", b.box("isu3", [1.6, 0.8, 0.5], [2.0, 0.4, 6], b.mat("#5a3a20")));
  b.register("setkyo", b.box("setkyo", [0.8, 1.2, 0.6], [0, 0.6, 11], b.mat("#4a3018")));
  b.register("kokai", b.box("kokai", [1.0, 2.2, 1.0], [2.4, 1.1, 9], b.mat("#3a2a1a")));
  b.sign("ky2-s", ["礼拝堂", "夜の祈り　消灯の際は火の用心"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#6a4a20", fg: "#ffffff" });
  b.lamp("ky2", [0, 4.0, 3.9], "#ffd8a0", 0.09, 6, true);
  b.lamp("ky2", [0, 4.0, 9.1], "#ffd8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shisai", [-1.6, 0, 10.2], { ...fig, cloth: "#101010", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shisai2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
