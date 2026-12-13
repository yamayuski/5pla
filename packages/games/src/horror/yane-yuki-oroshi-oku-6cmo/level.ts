import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 豪雪地帯の古民家の屋根裏と雪囲い（x=-3〜3, z=0〜12）。スコップ shovel, 雪山 yukiyama, 梯子 hashigo, 軒氷 noki, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a8088");
  const wall = b.mat("#8a9098");
  const ceil = b.mat("#2c3036");
  b.room("yy", [0, 0, 6.0], 6, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080a0e"), { locked: true, interactive: false });
  b.register("shovel", b.box("shovel", [0.2, 1.2, 0.3], [-2.4, 0.6, 3], b.mat("#707880")));
  b.register("yukiyama", b.box("yukiyama", [1.4, 1.0, 1.0], [2.0, 0.5, 5], b.mat("#e8f0f8")));
  b.register("hashigo", b.box("hashigo", [0.5, 2.4, 0.1], [-2.6, 1.2, 7.5], b.mat("#907048")));
  b.register("noki", b.box("noki", [0.3, 0.8, 0.3], [2.6, 1.8, 9.5], b.mat("#c0e0f0")));
  b.sign("yy-s", ["雪囲い", "屋根雪　一メートル八十"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#384048", fg: "#e8f4ff" });
  b.lamp("yy", [0, 2.5999999999999996, 3.5999999999999996], "#c8e0ff", 0.09, 6, true);
  b.lamp("yy", [0, 2.5999999999999996, 8.399999999999999], "#c8e0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yuki-hito", [-1.6, 0, 9.4], { ...fig, cloth: "#18202c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yuki-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
