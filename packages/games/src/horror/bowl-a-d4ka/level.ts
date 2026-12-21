import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 閉店したボウリング場のレーン脇通路（x=-2〜2, z=0〜11）。ピンの山 pin, スコアモニター score, 貸し靴の棚 kutsu, ボールリターン return, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5a7a");
  const wall = b.mat("#3a2e4a");
  const ceil = b.mat("#14101c");
  b.room("bw", [0, 0, 5.5], 4, 11, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010104"), { locked: true, interactive: false });
  b.register("pin", b.box("pin", [1.0, 0.6, 1.0], [-1.3, 0.3, 2.8], b.mat("#f0f0f0")));
  b.register("score", b.box("score", [1.0, 0.7, 0.2], [1.8, 1.7, 4.6], b.mat("#203040")));
  b.register("kutsu", b.box("kutsu", [1.2, 1.6, 0.5], [-1.5, 0.8, 6.6], b.mat("#8a3a2a")));
  b.register("return", b.box("return", [1.2, 0.5, 0.8], [1.4, 0.25, 8.8], b.mat("#2a2a30")));
  b.sign("bw-s", ["レーン", "営業は　二十四時まで　最終ゲーム　受付中"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#14101c", fg: "#c8a0ff" });
  b.lamp("bw", [0, 2.8, 3.3], "#c8a0ff", 0.09, 6, true);
  b.lamp("bw", [0, 2.8, 7.699999999999999], "#c8a0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("bw-hito", [0.0, 0, 9.8], { ...fig, cloth: "#050408", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("bw-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
