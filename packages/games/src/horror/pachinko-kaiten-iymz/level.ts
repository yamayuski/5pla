import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 閉店後のパチンコ店ホール（x=-3〜3, z=0〜12）。島の台 dai、玉箱 tamabako、景品カウンター keihin、防犯カメラ bouhan、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#483860");
  const wall = b.mat("#685888");
  const ceil = b.mat("#30244a");
  b.room("pk", [0, 0, 6.0], 6, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0c0818"), { locked: true, interactive: false });
  b.register("dai", b.box("dai", [2.4, 1.4, 0.5], [-1.8, 0.7, 5], b.mat("#a02060")));
  b.register("tamabako", b.box("tamabako", [0.6, 0.4, 0.6], [2.2, 0.2, 3.5], b.mat("#d0a030")));
  b.register("keihin", b.box("keihin", [1.6, 1.0, 0.7], [2.0, 0.5, 9], b.mat("#c0c0c0")));
  b.register("bouhan", b.box("bouhan", [0.4, 0.3, 0.4], [0, 2.8, 6], b.mat("#202020")));
  b.sign("pk-s", ["ホール", "閉店後　場内立入禁止"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#e020a0", fg: "#ffffff" });
  b.lamp("pk", [0, 3.0, 3.5999999999999996], "#f0a0e0", 0.09, 6, true);
  b.lamp("pk", [0, 3.0, 8.399999999999999], "#f0a0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kyaku9", [-1.8, 0, 9.4], { ...fig, cloth: "#383030", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kyaku10", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
