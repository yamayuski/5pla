import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 貸切の個室サウナと水風呂のある小さな施設（x=-3〜3, z=0〜9）。サウナストーブ stove, 砂時計 sunadokei, 温度計 ondo, 水風呂 mizuburo, 脱衣所の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a5a30");
  const wall = b.mat("#9a6a3a");
  const ceil = b.mat("#4a2a14");
  b.room("sn", [0, 0, 4.5], 6, 9, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0504"), { locked: true, interactive: false });
  b.register("stove", b.box("stove", [0.8, 0.8, 0.6], [2.2, 0.4, 6], b.mat("#404040")));
  b.register("sunadokei", b.box("sunadokei", [0.15, 0.3, 0.15], [-2.3, 1.0, 3], b.mat("#e8d8a0")));
  b.register("ondo", b.box("ondo", [0.2, 0.4, 0.05], [0, 1.6, 0.4], b.mat("#d8d0b8")));
  b.register("mizuburo", b.box("mizuburo", [1.4, 0.4, 1.4], [-1.8, 0.2, 7.4], b.mat("#3a6a8a")));
  b.sign("sn-s", ["サウナ室", "在室　十二分以内"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#6a3a1a", fg: "#ffe0b0" });
  b.lamp("sn", [0, 2.1999999999999997, 2.6999999999999997], "#ffb060", 0.09, 6, true);
  b.lamp("sn", [0, 2.1999999999999997, 6.3], "#ffb060", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sn-hito", [-1.8, 0, 6.2], { ...fig, cloth: "#2a1a10", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sn-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
