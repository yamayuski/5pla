import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 小さな製麺所の作業場（x=-3〜3, z=0〜12）。製麺機 seimen, 茹で釜 yudegama, 打ち台 uchidai, 冷蔵庫 reizou, 搬入口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8c0a8");
  const wall = b.mat("#d8d0b8");
  const ceil = b.mat("#8a8470");
  b.room("sm", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#070604"), { locked: true, interactive: false });
  b.register("seimen", b.box("seimen", [1.2, 1.4, 1.0], [-1.8, 0.7, 3], b.mat("#a8a8a0")));
  b.register("yudegama", b.box("yudegama", [1.0, 0.9, 1.0], [2.0, 0.45, 5.5], b.mat("#b0b0a8")));
  b.register("uchidai", b.box("uchidai", [2.0, 0.9, 1.0], [0, 0.45, 8], b.mat("#c0a878")));
  b.register("reizou", b.box("reizou", [0.9, 1.9, 0.8], [-2.4, 0.95, 10.5], b.mat("#d8d8d0")));
  b.sign("sm-s", ["製麺所", "製麺中　（機械に　近づかない）"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#a89878", fg: "#fff4d8" });
  b.lamp("sm", [0, 2.8, 3.5999999999999996], "#fff0d0", 0.09, 6, true);
  b.lamp("sm", [0, 2.8, 8.399999999999999], "#fff0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sm-hito", [0.0, 0, 11.0], { ...fig, cloth: "#14100c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sm-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
