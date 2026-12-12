import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 駅のホーム下の退避スペースと線路脇（x=-3〜3, z=0〜13）。退避所 taihi, 信号灯 shingo2, 工具袋 fukuro2, 作業予定表 yotei, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a4a48");
  const wall = b.mat("#6a6a68");
  const ceil = b.mat("#2a2a28");
  b.room("sg", [0, 0, 6.5], 5, 13, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080808"), { locked: true, interactive: false });
  b.register("taihi", b.box("taihi", [1.0, 1.8, 1.0], [-1.8, 0.9, 4], b.mat("#5a5a58")));
  b.register("shingo2", b.box("shingo2", [0.2, 0.6, 0.2], [2.0, 0.3, 5], b.mat("#d03030")));
  b.register("fukuro2", b.box("fukuro2", [0.6, 0.5, 0.4], [2.0, 0.25, 8.5], b.mat("#6a5a30")));
  b.register("yotei", b.box("yotei", [0.8, 0.6, 0.1], [-2.2, 1.4, 9], b.mat("#e0e0d0")));
  b.sign("sg-s", ["線路脇", "最終列車通過後　作業開始"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#c8a020", fg: "#202020" });
  b.lamp("sg", [0, 2.1999999999999997, 3.9], "#ffd890", 0.09, 6, true);
  b.lamp("sg", [0, 2.1999999999999997, 9.1], "#ffd890", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sagyoin3", [1.4, 0, 10.6], { ...fig, cloth: "#d8d0a0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sagyoin4", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
