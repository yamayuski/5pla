import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 健診センターの測定室（x=-3〜3, z=0〜12）。体重計 taijuu, 身長計 shinchou, 視力検査表 shiryoku, 更衣カーテン curtain2, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#d0d8d8");
  const wall = b.mat("#a0a8a8");
  const ceil = b.mat("#c0c8c8");
  b.room("kr", [0, 0, 6.0], 5, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050606"), { locked: true, interactive: false });
  b.register("taijuu", b.box("taijuu", [0.6, 0.1, 0.6], [-1.5, 0.05, 3.5], b.mat("#e0e0e0")));
  b.register("shinchou", b.box("shinchou", [0.3, 2.0, 0.3], [2.2, 1.0, 5], b.mat("#c0c0c0")));
  b.register("shiryoku", b.box("shiryoku", [0.8, 1.0, 0.1], [-2.4, 1.6, 8], b.mat("#f0f0f0")));
  b.register("curtain2", b.box("curtain2", [1.4, 2.0, 0.1], [1.5, 1.0, 9], b.mat("#a0c0c0")));
  b.sign("kr-s", ["測定室", "健康診断　本日の受付"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#4a8a8a", fg: "#ffffff" });
  b.lamp("kr", [0, 2.5999999999999996, 3.5999999999999996], "#e8f0f0", 0.09, 6, true);
  b.lamp("kr", [0, 2.5999999999999996, 8.399999999999999], "#e8f0f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kensa", [0.8, 0, 9.6], { ...fig, cloth: "#e8e8e8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kensa2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
