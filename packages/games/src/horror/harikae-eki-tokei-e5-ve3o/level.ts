import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 小さな駅の事務室（x=-2.5〜2.5, z=0〜10）。証明書の束 shoumei, 時刻表 jikoku, 運行盤 unkou, 乗車券の機械 kenbaiki, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8c8c82");
  const wall = b.mat("#9c9c92");
  const ceil = b.mat("#4c4c44");
  b.room("he", [0, 0, 5.0], 5, 10, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040404"), { locked: true, interactive: false });
  b.register("shoumei", b.box("shoumei", [0.4, 0.1, 0.3], [-1.5, 0.9, 2.5], b.mat("#f0f0e8")));
  b.register("jikoku", b.box("jikoku", [1.2, 0.9, 0.05], [2.4, 1.6, 4.5], b.mat("#e0e0d0")));
  b.register("unkou", b.box("unkou", [1.4, 1.0, 0.3], [-2.2, 1.2, 7], b.mat("#202820")));
  b.register("kenbaiki", b.box("kenbaiki", [0.5, 1.2, 0.4], [2.0, 0.6, 8.5], b.mat("#606880")));
  b.sign("he-s", ["事務室", "本日の運転は　終了しました"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#484840", fg: "#f0f0d8" });
  b.lamp("he", [0, 2.5, 3.0], "#f0f0d0", 0.09, 6, true);
  b.lamp("he", [0, 2.5, 7.0], "#f0f0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("he-hito", [0.0, 0, 8.8], { ...fig, cloth: "#0a0a08", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("he-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
