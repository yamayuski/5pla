import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山頂の電波中継局の機械室（x=-3〜3, z=0〜12）。送信機 sousin, ラック rack, 非常灯 hijou, 日報 nippou, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5058");
  const wall = b.mat("#5a6068");
  const ceil = b.mat("#1c2024");
  b.room("dc", [0, 0, 6.0], 6, 12, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#04060a"), { locked: true, interactive: false });
  b.register("sousin", b.box("sousin", [1.0, 1.8, 0.6], [-2.2, 0.9, 3], b.mat("#606870")));
  b.register("rack", b.box("rack", [0.8, 1.9, 0.5], [2.3, 0.95, 5], b.mat("#505860")));
  b.register("hijou", b.box("hijou", [0.3, 0.2, 0.2], [-2.6, 2.2, 8], b.mat("#c03030")));
  b.register("nippou", b.box("nippou", [0.4, 0.04, 0.3], [2.5, 0.9, 9.5], b.mat("#e0e0d0")));
  b.sign("dc-s", ["機械室", "送信出力　正常　受信　麓　〇件"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#283038", fg: "#d8f0ff" });
  b.lamp("dc", [0, 2.4, 3.5999999999999996], "#a0d0ff", 0.09, 6, true);
  b.lamp("dc", [0, 2.4, 8.399999999999999], "#a0d0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("denpa-hito", [1.6, 0, 9.6], { ...fig, cloth: "#080c14", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("denpa-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
