import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山中の廃駅（x=-3〜3, z=0〜12）。時刻表 jikoku、ベンチ bench5、信号機 shingouki、保線小屋 hosen、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3c4838");
  const wall = b.mat("#5a6858");
  const ceil = b.mat("#262e24");
  b.room("ss", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0c100a"), { locked: true, interactive: false });
  b.register("jikoku", b.box("jikoku", [0.8, 0.6, 0.1], [-2.4, 1.5, 3], b.mat("#e0d8c0")));
  b.register("bench5", b.box("bench5", [1.4, 0.4, 0.5], [2.4, 0.2, 5], b.mat("#604830")));
  b.register("shingouki", b.box("shingouki", [0.2, 2.0, 0.2], [-2.5, 1.0, 8], b.mat("#404040")));
  b.register("hosen", b.box("hosen", [1.0, 1.0, 0.8], [2.4, 0.5, 9], b.mat("#706050")));
  b.sign("ss-s", ["廃駅", "最終　二十四時"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#608060", fg: "#ffffff" });
  b.lamp("ss", [0, 2.8, 3.5999999999999996], "#b0d0a8", 0.09, 6, true);
  b.lamp("ss", [0, 2.8, 8.399999999999999], "#b0d0a8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ekiin", [1.0, 0, 10.4], { ...fig, cloth: "#304030", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ekiin2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
