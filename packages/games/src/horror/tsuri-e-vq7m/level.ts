import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 小さな無人駅のホームと待合室（x=-2〜2, z=0〜12）。時刻表 jikokuhyo, ベンチ bench, 券売機 kenbaiki, 踏切の警報器 keihou, 改札 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a7a74");
  const wall = b.mat("#5a5a54");
  const ceil = b.mat("#1a1a1c");
  b.room("mk", [0, 0, 6.0], 4, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010102"), { locked: true, interactive: false });
  b.register("jikokuhyo", b.box("jikokuhyo", [0.9, 0.7, 0.1], [-1.9, 1.5, 2.4], b.mat("#e8e8d8")));
  b.register("bench", b.box("bench", [1.4, 0.5, 0.5], [1.4, 0.25, 4.4], b.mat("#7a5a3a")));
  b.register("kenbaiki", b.box("kenbaiki", [0.7, 1.4, 0.5], [-1.6, 0.7, 6.6], b.mat("#8a9a9a")));
  b.register("keihou", b.box("keihou", [0.3, 2.0, 0.3], [1.7, 1.0, 8.8], b.mat("#d0c040")));
  b.sign("mk-s", ["ホーム", "次の列車は　ありません"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#1a1a1c", fg: "#d8e8e0" });
  b.lamp("mk", [0, 2.8, 3.5999999999999996], "#d8e8e0", 0.09, 6, true);
  b.lamp("mk", [0, 2.8, 8.399999999999999], "#d8e8e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("mk-hito", [0.0, 0, 10.4], { ...fig, cloth: "#040405", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("mk-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
