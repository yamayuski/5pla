import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 空き地の小屋（x=-3〜3, z=0〜12）。猫の餌皿 esa, 古いソファ sofa, 缶詰の山 kanzume, 小さな祠 hokora2, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#38403a");
  const wall = b.mat("#202828");
  const ceil = b.mat("#1c2220");
  b.room("nn", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#04060a"), { locked: true, interactive: false });
  b.register("esa", b.box("esa", [0.5, 0.1, 0.5], [-2.3, 0.05, 3], b.mat("#a0a0a0")));
  b.register("sofa", b.box("sofa", [1.6, 0.8, 0.8], [2.0, 0.4, 5], b.mat("#604030")));
  b.register("kanzume", b.box("kanzume", [0.6, 0.5, 0.6], [-2.4, 0.25, 8], b.mat("#808080")));
  b.register("hokora2", b.box("hokora2", [0.6, 0.7, 0.5], [2.4, 0.35, 9.5], b.mat("#707068")));
  b.sign("nn-s", ["空き地", "猫に　餌を　あげないで"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#405030", fg: "#f8ffe0" });
  b.lamp("nn", [0, 2.8, 3.5999999999999996], "#ffe0a0", 0.09, 6, true);
  b.lamp("nn", [0, 2.8, 8.399999999999999], "#ffe0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("neko-hito", [1.5, 0, 9.8], { ...fig, cloth: "#100c0c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("neko-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
