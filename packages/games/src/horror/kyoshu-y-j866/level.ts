import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 教習所のコース上の車内と周囲（x=-2〜2, z=0〜14）。教習車 kuruma, 一時停止の標識 tomare, 信号機 shingo, カーブミラー mirror, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6e70");
  const wall = b.mat("#52565a");
  const ceil = b.mat("#1e2224");
  b.room("ky", [0, 0, 7.0], 4, 14, 3, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 3, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010102"), { locked: true, interactive: false });
  b.register("kuruma", b.box("kuruma", [1.4, 1.2, 2.4], [-0.6, 0.6, 3], b.mat("#c0c0c8")));
  b.register("tomare", b.box("tomare", [0.5, 1.6, 0.1], [1.6, 0.8, 5.5], b.mat("#c02020")));
  b.register("shingo", b.box("shingo", [0.4, 2.2, 0.4], [-1.6, 1.1, 8], b.mat("#303030")));
  b.register("mirror", b.box("mirror", [0.4, 0.4, 0.1], [1.6, 1.6, 10.5], b.mat("#a0b0c0")));
  b.sign("ky-s", ["教習所", "本日の路上教習は　終了"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#1e2224", fg: "#d8e8f0" });
  b.lamp("ky", [0, 2.8, 4.2], "#d8e8f0", 0.09, 6, true);
  b.lamp("ky", [0, 2.8, 9.799999999999999], "#d8e8f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ky-hito", [0.0, 0, 12.4], { ...fig, cloth: "#040506", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ky-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
