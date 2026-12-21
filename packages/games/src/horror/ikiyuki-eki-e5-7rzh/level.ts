import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 無人駅の待合室（x=-2.5〜2.5, z=0〜8）。石油ストーブ stove, 時刻表 jikoku, ベンチ bench, 切符の自販機 kippu, 改札の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#887860");
  const wall = b.mat("#a09070");
  const ceil = b.mat("#504030");
  b.room("ie", [0, 0, 4.0], 5, 8, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040406"), { locked: true, interactive: false });
  b.register("stove", b.box("stove", [0.6, 0.9, 0.6], [-1.8, 0.45, 2.5], b.mat("#a03020")));
  b.register("jikoku", b.box("jikoku", [0.8, 0.6, 0.05], [2.4, 1.6, 3.5], b.mat("#e0e0d0")));
  b.register("bench", b.box("bench", [2.0, 0.4, 0.5], [0.5, 0.2, 5.0], b.mat("#706040")));
  b.register("kippu", b.box("kippu", [0.6, 1.4, 0.4], [-2.0, 0.7, 6.8], b.mat("#305080")));
  b.sign("ie-s", ["待合室", "次の列車　未定　（雪のため）"], [0.9, 0.45], [0, 2.3, 7.9], Math.PI, { bg: "#404858", fg: "#f0f0ff" });
  b.lamp("ie", [0, 2.5999999999999996, 2.4], "#ffc880", 0.09, 6, true);
  b.lamp("ie", [0, 2.5999999999999996, 5.6], "#ffc880", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ie-hito", [0.0, 0, 6.6], { ...fig, cloth: "#080810", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ie-hito2", [0, 0, 7.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
