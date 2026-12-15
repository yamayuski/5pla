import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 無人洗車場（x=-3〜3, z=0〜13）。洗車機 senshaki, 料金機 ryokin, ホース hose, バケツ bucket, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5a60");
  const wall = b.mat("#5a6a70");
  const ceil = b.mat("#1a2428");
  b.room("ks", [0, 0, 6.5], 6, 13, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030506"), { locked: true, interactive: false });
  b.register("senshaki", b.box("senshaki", [2.2, 2.4, 2.0], [-1.6, 1.2, 4], b.mat("#506870")));
  b.register("ryokin", b.box("ryokin", [0.4, 1.2, 0.3], [2.6, 0.6, 2.5], b.mat("#c08020")));
  b.register("hose", b.box("hose", [0.3, 0.3, 1.0], [2.4, 0.15, 7], b.mat("#202020")));
  b.register("bucket", b.box("bucket", [0.4, 0.4, 0.4], [-2.5, 0.2, 10], b.mat("#2060a0")));
  b.sign("ks-s", ["洗車場", "営業中　（無人　二十四時間）"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#304050", fg: "#c0f0ff" });
  b.lamp("ks", [0, 3.1999999999999997, 3.9], "#a0e0ff", 0.09, 6, true);
  b.lamp("ks", [0, 3.1999999999999997, 9.1], "#a0e0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ks-hito", [0.0, 0, 11.8], { ...fig, cloth: "#04080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ks-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
