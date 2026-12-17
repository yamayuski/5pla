import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 特急車両の客室（x=-1.5〜1.5, z=0〜14）。座席 zaseki, 網棚 amidana, 車内案内表示 hyouji, 車窓 shasou, 連結扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#506870");
  const wall = b.mat("#384850");
  const ceil = b.mat("#a0b0b8");
  b.room("hj", [0, 0, 7.0], 3, 14, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010204"), { locked: true, interactive: false });
  b.register("zaseki", b.box("zaseki", [1.0, 0.9, 0.5], [-0.9, 0.45, 3.5], b.mat("#304860")));
  b.register("amidana", b.box("amidana", [0.4, 0.2, 2.0], [1.3, 1.9, 6], b.mat("#909090")));
  b.register("hyouji", b.box("hyouji", [0.8, 0.2, 0.1], [0.0, 2.3, 8], b.mat("#101010")));
  b.register("shasou", b.box("shasou", [0.05, 0.8, 1.6], [1.45, 1.3, 10], b.mat("#0a1020")));
  b.sign("hj-s", ["客室", "次は　終点　　お忘れ物　ございませんよう"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#304050", fg: "#e0fff0" });
  b.lamp("hj", [0, 2.4, 4.2], "#d8f0e8", 0.09, 6, true);
  b.lamp("hj", [0, 2.4, 9.799999999999999], "#d8f0e8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hj-hito", [0.0, 0, 12.6], { ...fig, cloth: "#06060a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hj-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
