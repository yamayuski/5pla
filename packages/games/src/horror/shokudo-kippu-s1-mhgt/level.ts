import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 駅前の古い食堂（x=-3〜3, z=0〜12）。食券機 kenbaiki, 厨房の窓 chubo, お冷やのポット pot, 壁のメニュー menu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a6a4a");
  const wall = b.mat("#a8886a");
  const ceil = b.mat("#4a3626");
  b.room("sd", [0, 0, 6.0], 6, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040302"), { locked: true, interactive: false });
  b.register("kenbaiki", b.box("kenbaiki", [0.7, 1.5, 0.5], [-2.4, 0.75, 2], b.mat("#c04030")));
  b.register("chubo", b.box("chubo", [1.6, 0.8, 0.1], [0, 1.4, 10.4], b.mat("#2a2420")));
  b.register("pot", b.box("pot", [0.3, 0.4, 0.3], [1.0, 0.8, 5], b.mat("#c0c0c0")));
  b.register("menu", b.box("menu", [1.4, 0.7, 0.05], [2.8, 1.8, 7], b.mat("#e0d8b8")));
  b.sign("sd-s", ["食堂", "本日の営業は　終了しました"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#604030", fg: "#fff0d0" });
  b.lamp("sd", [0, 2.5999999999999996, 3.5999999999999996], "#ffd8a0", 0.09, 6, true);
  b.lamp("sd", [0, 2.5999999999999996, 8.399999999999999], "#ffd8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sd-hito", [0.0, 0, 10.0], { ...fig, cloth: "#0a0806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sd-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
