import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 市民体育館（x=-4〜4, z=0〜14）。脚立 kyatatsu, 蛍光灯の箱 hako, 得点板 tokuten, ボール籠 kago, 搬入口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b8a078");
  const wall = b.mat("#c8b088");
  const ceil = b.mat("#4a3820");
  b.room("tk", [0, 0, 7.0], 8, 14, 6.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 6.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020201"), { locked: true, interactive: false });
  b.register("kyatatsu", b.box("kyatatsu", [0.6, 2.4, 0.6], [-2.5, 1.2, 3.5], b.mat("#c0c0c0")));
  b.register("hako", b.box("hako", [1.0, 0.4, 0.6], [2.5, 0.2, 6.0], b.mat("#c0a070")));
  b.register("tokuten", b.box("tokuten", [1.6, 0.9, 0.1], [0.0, 3.0, 13.0], b.mat("#203020")));
  b.register("kago", b.box("kago", [0.8, 0.8, 0.8], [-3.0, 0.4, 9.5], b.mat("#a0a0a0")));
  b.sign("tk-s", ["体育館", "夜間作業中　照明　一部消灯"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#c0a020", fg: "#201800" });
  b.lamp("tk", [0, 5.8, 4.2], "#f0f0e0", 0.09, 6, true);
  b.lamp("tk", [0, 5.8, 9.799999999999999], "#f0f0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tk-hito", [0.0, 0, 12.0], { ...fig, cloth: "#04040a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tk-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
